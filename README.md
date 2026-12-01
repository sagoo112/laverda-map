# Laverda-App und PHP-API

Laverda Map ist das Orts- und Ressourcenverzeichnis des Clubs. Nach der Anmeldung mit dem Clubkonto lädt die App die Einträge standardmässig über HTTPS von der PHP-API. Die API prüft die Sitzung und liest die freigegebenen Einträge des Clubs aus MariaDB.

## Bestandteile

- [App](app/README.md): Expo SDK 57 / React Native, Google Maps auf Android und Apple Maps auf iOS, Suche, Favoriten, Kontakt und Eintragsvorschläge.
- [Backend](api/README.md): PHP 8.3+, PDO/MariaDB, Tenants, Passwort-Hashes, widerrufbare Sitzungen, Migrationen und idempotenter Datenimport. Kein Node-Server, Docker oder Composer im Betrieb.
- `api/places.json`: redaktionelle Importquelle. Die laufende API liest ausschliesslich die Datenbank.
- [Archiv](archive/README.md) mit historischen Datenquellen und früheren Projektberichten.
- `app/src/data/places.json` enthält die beim Test-Build mitgelieferte Ortsliste.

## Zugriff und Daten

Clubkonten wie `laverda-ch` und `laverda-it` können dasselbe Verzeichnis des Tenants `laverda` nutzen. Jedes angemeldete Gerät erhält eine eigene Sitzung. Unter **Club → Einstellungen → Online-API verwenden** lässt sich nach der Anmeldung zur mitgelieferten Ortsliste wechseln. Die App speichert diese Auswahl auf dem Gerät.

## Beiträge und Kontakt

Auf der Club-Seite stehen Kontakt und ein Vorschlagsformular bereit. Die Mail-App öffnet einen vom Nutzer überprüfbaren Entwurf mit einem JSON-Anhang im Importformat. Kein automatischer Versand und keine automatische Veröffentlichung. Der Platzhalter `kontakt@example.org` wird angezeigt; solange keine echte Adresse konfiguriert ist, öffnet der Entwurf ohne Empfänger.

## Einrichtung

Zum lokalen Arbeiten: [App testen und Android bauen](app/LOCAL-DEVELOPMENT.md) und [API/MariaDB einrichten und testen](api/LOCAL-DEVELOPMENT.md). Beide Anleitungen erklären die Befehle und das spätere Stoppen der Dienste.

Der [Hosttech-Leitfaden für App-Benutzer](api/README.md#app-benutzer-einrichten) beschreibt die Einrichtung über phpMyAdmin. Die [EAS-Anleitung](app/EAS-SETUP.md) erklärt den Bau der Test-APK und des AAB für Google Play.

## Prüfungen

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File .\app\scripts\local.ps1 Verify
```

Beim ersten Checkout zuerst denselben App-Helfer mit `Setup` statt `Verify` aufrufen. `Verify` bündelt TypeScript, Lint, Tests, Formatierung, Paketprüfung und Bundle-Export; bei Fehlern bricht es ab.

Backend-Tests, direkte lokale DB-Anmeldung (`local.ps1 Database`) und Start-/Stop-Werkzeuge stehen in [api/LOCAL-DEVELOPMENT.md](api/LOCAL-DEVELOPMENT.md). Integrations-/Upgrade-Tests dürfen nur isolierte `laverda_test_*`-Datenbanken verwenden. Native Karteninteraktion, SecureStore und Mail-Apps sind zusätzlich auf echten Geräten zu prüfen.
