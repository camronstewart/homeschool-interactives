# Vendored three.js

Stewart Homeschooling Resources bundles three.js **0.160.0** locally so Utah Valley in 3D and A Real Dutch Windmill work offline and do not load scripts from a CDN.

- License: MIT (`LICENSE`)
- Upstream: https://github.com/mrdoob/three.js/tree/r160
- Used by: `utah-valley/`, `windmill/`

If a future 3D page needs another three.js addon, copy that file from the same 0.160.0 release into `examples/jsm/` and keep the import map pointed at this folder.
