<?php

declare(strict_types=1);

require dirname(__DIR__) . '/src/bootstrap.php';
if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}
$slug = $argv[1] ?? 'laverda';
if (!preg_match('/^[a-z0-9-]{1,128}$/D', $slug)) {
    fwrite(STDERR, "Invalid tenant slug.\n");
    exit(1);
}
try {
    $username = LaverdaApi\Auth\ClubAccess::username($argv[2] ?? '');
    $options = array_slice($argv, 3);
    if ($username === null || array_diff($options, ['--sql', '--set']) !== []) {
        throw new RuntimeException('Usage: set-password.php TENANT USERNAME [--sql] [--set]');
    }
    if (stream_isatty(STDIN)) {
        fwrite(STDERR, "Enter user password (15–72 UTF-8 bytes), then repeat on the next line. Input may be visible in your terminal; never put it in command arguments.\n");
    }
    $password = rtrim((string) fgets(STDIN, 1024), "\r\n");
    $confirmation = rtrim((string) fgets(STDIN, 1024), "\r\n");
    if ($password !== $confirmation) {
        throw new RuntimeException('Passphrases do not match.');
    }
    $hash = LaverdaApi\Auth\ClubAccess::passwordHash($password);
    unset($password, $confirmation);
    // Both identifiers are allow-listed above. Hex encodes the locally generated hash for SQL export.
    $hexHash = bin2hex($hash);
    $sql = "INSERT INTO app_users (tenant_id, username, password_hash)\n"
        . "VALUES ((SELECT id FROM tenants WHERE slug = '$slug'), '$username', UNHEX('$hexHash'))";
    if (in_array('--set', $options, true)) {
        $sql .= "\nON DUPLICATE KEY UPDATE password_hash = VALUES(password_hash), password_version = password_version + 1";
    }
    if (in_array('--sql', $options, true)) {
        echo $sql . ";\n";
    } else {
        LaverdaApi\Database::connect()->exec($sql);
        echo "User password saved.\n";
    }
} catch (Throwable $error) {
    fwrite(STDERR, $error->getMessage() . PHP_EOL);
    exit(1);
}
