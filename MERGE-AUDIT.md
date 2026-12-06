# AMINE PS4 — unified source archive (6.00–14.02)

## Layout
- `index.html`: unified firmware selector.
- `stable/`: source project containing patch files for 6.00 through 11.00/11.02 (see its constants and patch table).
- `legacy/`: preserved source project, routed here for 11.50.
- `amine/`: renamed folder for the former Afterglow project, covering the firmware entries listed by that source through 14.02. Internal JavaScript identifiers such as `afterglow` remain unchanged where they are part of the existing code interface.

## Duplicate handling
- Removed the duplicate `stable/src/payload.bin`; `stable/src/main.js` now loads the identical canonical `legacy/payload.bin`.
- Removed the duplicate `stable/src/ps4/patches/1100.bin`; the stable loader now loads the identical canonical `legacy/patches/1100.bin` for that patch key.
- Same-sized or byte-identical firmware-specific patchset files inside `amine/` were retained where the loader expects distinct firmware filenames.
- No exploit offsets, patch bytes, or payload contents were edited.

## Validation limits
- Firmware routing is based on the version lists present in the supplied source projects; this is not proof of runtime compatibility.
- Static file, path, duplicate, and manifest checks cannot validate exploit success, stability, or GoldHEN startup on a console.
- The original AMINE/Afterglow audit notes that 14.02 WebKit offsets were inherited from 14.00 and were not measured; this limitation is not resolved by this packaging pass.


## Lapse launch integration
- Added a dedicated **Run Lapse** control to the stable 6.00–11.02 host.
- The control explicitly selects the existing stable Lapse chain, persists that selection, and invokes the same guarded launcher as the normal Jailbreak control.
- Existing Poops selection and auto-launch behavior are retained.
- Updated the stable offline cache hashes for the changed page and launcher script.
- This is a routing/UI integration only: exploit code, offsets, kernel patch blobs, and payloads were not changed. Static checks cannot prove runtime exploit compatibility on hardware.
