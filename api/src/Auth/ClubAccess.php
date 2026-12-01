<?php

declare(strict_types=1);

namespace LaverdaApi\Auth;

use PDO;
use RuntimeException;

final class ClubAccess
{
    public const SESSION_SECONDS = 86400;

    public function __construct(private readonly PDO $pdo) {}

    public static function passwordHash(#[\SensitiveParameter] string $password): string
    {
        if (strlen($password) < 15 || strlen($password) > 72 || str_contains($password, "\0")) {
            throw new RuntimeException('Use a passphrase between 15 and 72 UTF-8 bytes.');
        }
        return password_hash($password, PASSWORD_DEFAULT);
    }

    public static function username(string $input): ?string
    {
        $name = strtolower(trim($input));
        return preg_match('/^[a-z0-9][a-z0-9._-]{0,63}$/D', $name) === 1 ? $name : null;
    }

    /** @return array{token: string, expiresAt: string, tenant: string, username: string}|null */
    public function login(string $slug, string $username, #[\SensitiveParameter] string $password, string $address): ?array
    {
        $now = time();
        $bucket = hash('sha256', $slug . "\0" . $address);
        $limit = $this->pdo->prepare('INSERT INTO auth_login_limits VALUES (?, ?, 1)
            ON DUPLICATE KEY UPDATE attempts = IF(window_started_at <= ?, 1, attempts + 1),
            window_started_at = IF(window_started_at <= ?, VALUES(window_started_at), window_started_at)');
        $limit->execute([$bucket, $now, $now - 900, $now - 900]);
        $count = $this->pdo->prepare('SELECT attempts FROM auth_login_limits WHERE bucket_key = ?');
        $count->execute([$bucket]);
        if ((int) $count->fetchColumn() > 10) {
            throw new RuntimeException('login_rate_limited');
        }
        $lookup = $this->pdo->prepare('SELECT t.id AS tenant_id, t.auth_version, u.id AS user_id, u.password_hash, u.password_version
            FROM tenants t JOIN app_users u ON u.tenant_id = t.id
            WHERE t.slug = ? AND t.is_active = 1 AND u.username = ?');
        $lookup->execute([$slug, $username]);
        $account = $lookup->fetch();
        $hash = is_array($account) ? $account['password_hash'] : null;
        // Perform a real hash comparison even for unknown/unconfigured tenants.
        $candidate = is_string($hash) ? $hash : '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.';
        $verified = password_verify($password, $candidate);
        if (!$verified || !is_string($hash)) {
            return null;
        }
        $token = bin2hex(random_bytes(32));
        $expires = $now + self::SESSION_SECONDS;
        $insert = $this->pdo->prepare('INSERT INTO auth_sessions (token_hash, tenant_id, auth_version, user_id, password_version, expires_at)
            VALUES (?, ?, ?, ?, ?, ?)');
        $insert->execute([hash('sha256', $token), $account['tenant_id'], $account['auth_version'], $account['user_id'], $account['password_version'], $expires]);
        $this->pdo->prepare('DELETE FROM auth_login_limits WHERE bucket_key = ? OR window_started_at < ?')
            ->execute([$bucket, $now - 86400]);
        $this->pdo->prepare('DELETE FROM auth_sessions WHERE expires_at <= ?')->execute([$now]);
        return ['token' => $token, 'expiresAt' => gmdate('Y-m-d\TH:i:s\Z', $expires), 'tenant' => $slug, 'username' => $username];
    }

    /** @return array{tenant: string, username: string, expiresAt: string}|null */
    public function session(string $slug, string $token): ?array
    {
        if (!preg_match('/^[a-f0-9]{64}$/D', $token)) {
            return null;
        }
        $query = $this->pdo->prepare('SELECT s.expires_at, u.username FROM auth_sessions s
            JOIN tenants t ON t.id = s.tenant_id AND t.auth_version = s.auth_version
            JOIN app_users u ON u.id = s.user_id AND u.tenant_id = t.id AND u.password_version = s.password_version
            WHERE s.token_hash = ? AND t.slug = ? AND t.is_active = 1 AND s.expires_at > ?');
        $query->execute([hash('sha256', $token), $slug, time()]);
        $row = $query->fetch();
        return $row === false ? null : ['tenant' => $slug, 'username' => $row['username'],
            'expiresAt' => gmdate('Y-m-d\TH:i:s\Z', (int) $row['expires_at'])];
    }

    public function logout(string $token): void
    {
        $this->pdo->prepare('DELETE FROM auth_sessions WHERE token_hash = ?')->execute([hash('sha256', $token)]);
    }
}
