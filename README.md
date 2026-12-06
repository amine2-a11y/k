# AMINE PS4 — GoldHEN Edition

A redesigned PlayStation 4 host interface focused on GoldHEN only. The original exploit-chain implementation and its attribution/license files are retained as the technical engine.

## Features
- New AMINE PS4 dashboard and navigation
- GoldHEN-only payload selection and dispatch
- Automatic console/firmware detection
- Firmware compatibility checks before manual activation
- Firmware-based offline cache manager
- Responsive layout for PS4 browser and mobile screens

## Run locally
Serve this directory with a static HTTP server and open `index.html`. For PS4 use, host it on a compatible local web server or supported static host.

## Important
GoldHEN availability depends on the console firmware and the payload versions included in this build. The interface does not guarantee a successful activation on unsupported firmware. Test on a compatible console.

## Credits and license
The exploit-chain source and payload components retain their original notices and attributions. See `LICENSE` and the relevant source headers for licensing details.


## Upstream attribution

This edition retains the original exploit-chain components and their notices. The upstream project credits and contributor acknowledgements are preserved below.

## Copyright and Authors

AGPL-3.0-or-later (see [LICENSE](LICENSE)). Part of this repo belongs to the group `anonymous`. We refer to anonymous contributors as "anonymous" as well.

---

## Credits in no particular order
- **abc:** For PSFree userland and Lapse kernel exploits.
- **Al-Azif:** For the modular (multi-file) PSFree Lapse and AIO workaround implementations.
- **anonymous:** For PS4 firmware kernel dumps.
- **Dr.Yenyen:** For intensive multi-firmware testing.
- **Egycnq:** Porting Netctrl to slopkit.
- **Feyzee61:** For the PSFree lapse bundle (single file) and 6.7x exploit implementations.
- **Fire30:** For Bad Hoist userland exploit.
- **GattoDev:** For the WebKitty logo.
- **Jordy and Sonic-Iso:** Original Slopkit project.
- **Nathan Fargo and ufm42:** For CSSFontFace userland exploit.
- **Payload developers:** For their payloads.
- **Nazky:** For being the first host I took a peek at.
- **qwertyoruiopz:** for BPF Double Free
- **Raw Game:** For implementing a PS4 port for the Slopkit Lapse and Netctrl and also SlopKit Relapse.
- **sleirsgoevy:** For 6.7x kernel exploit. 
- **TheFlow:** For Netctrl kernel exploit.
- **ufm42:** For CSSFontFace Netctrl and Lapse and Wobkot Lapse and Afterglow implementations.
- **m0zz:** For slopkit afterglow implementation

Check the appropriate files for any **extra** contributors. Unless otherwise stated, everything here can also be credited to us.
