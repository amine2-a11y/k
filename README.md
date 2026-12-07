# AMINE PS4 — 9.00 Modular / Offline Edition

- Original AMINE PS4 theme and interface retained.
- Exact firmware 9.00 dispatches to PSFree Modular + Lapse from WebKitty.
- Other firmware versions retain the original AMINE exploit engine.
- `host/offline.appcache` enumerates every local host file for offline caching.
- GoldHEN payload remains `host/src/ps4/payload.bin`.

## Offline setup
1. Host the complete `host/` folder on a local HTTP server.
2. Open the host on PS4 and wait for the browser cache to finish.
3. Reopen the same local host URL offline.

## Validation limits
Static file, path, manifest, and JavaScript syntax checks are included in the report.
A real PS4 9.00 runtime test is still required; this archive does not claim the exploit
or GoldHEN injection has been confirmed on hardware.

See `BUILD-AND-TEST-REPORT.txt`.
