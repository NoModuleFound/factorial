# Decisions log

Each entry: what was decided, why, and what it affects. Newest at the bottom.

## D1. factorial.html is a minified survival game, not a factory prototype
**Found:** `factorial.html` (4.9 MB, 16 707 lines) is a production bundle (esbuild IIFE) of a game titled
**"Cold Ridge"**: an open-world winter survival game (health, energy, thirst and hunger bars, axe, logs,
fire pits, tent, torch, wolves, hunter's hut, mine, frozen lake, day/night and weather, radio rescue win
condition). It inlines three.js (a recent r18x build), the Jolt physics WASM (~4 MB) and the game code,
all minified to one-letter identifiers. It contains **no** belts, inserters, machines, recipes or research.

**Decision:** The brief's Phase A ("move code, do not rewrite logic") cannot be done on minified code:
there are no named functions to move, and "extracting" would mean de-minifying and hand-renaming
~110 KB of game logic that is not the game we are building. Following the brief's own rule ("if an
extraction cannot be done safely, leave it and note it instead of rewriting"):
- `factorial.html` stays untouched as the legacy reference.
- What *can* be moved verbatim is moved: the CSS (HUD bars, menu, touch controls) and the HTML markup
  of the HUD/touch/menu/loading screen.
- What the prototype defines and the brief asks to keep, is kept: the **theme** ("Cold Ridge": a
  mountain ridge where autumn turns into winter), its HUD look, its controls scheme (WASD, mouse wheel
  zoom, E interact, R rotate, Esc pause, M mute, on-screen stick + buttons on touch), localStorage
  save/continue, the menu flow (start / continue / pause / settings), and its win condition (radio
  rescue), adapted into a factory goal.
- The factory game is built new, as modules, following the target layout.
- `docs/PARITY.md` lists every prototype feature and marks it **Carry**, **Adapt** or **Dropped** with a
  reason; parity is judged on Carry/Adapt items.

**Reversible?** Yes: the prototype is untouched; dropped survival systems can be re-added later.

## D2. .gitignore is an allow-list
The repo's `.gitignore` ignores everything (`/*`) except listed paths. New top-level paths (index.html,
css/, src/, vendor/, tools/, tests/, docs/, CLAUDE.md, package.json) were added to the allow-list.

## D3. Theme
Kept from the prototype: **Cold Ridge**. Product name for the factory game: **Cold Ridge Works**.
See docs/DESIGN.md. No alternative themes proposed because the prototype already defines one (brief rule).

## D4. three.js version
`three@0.170.0` installed with npm in a scratch directory; `build/three.module.js` (self-contained in
r170) and `LICENSE` copied to `vendor/three/`. Loaded through an importmap (`"three": "./vendor/three/three.module.js"`).
No addons needed so far.

## D5. Simulation simplifications
- Runners are single-lane, 4 items per tile (DESIGN). Curves are detected from the feeding belt
  (`inDir`); side-loads enter mid-tile. Belts update downstream-first so compressed lines do not lose a
  tick at each tile boundary (tested: 8.0 items/s).
- Kilns are electric and auto-pick their recipe from the first ore inserted (furnace-like); benches need a
  recipe chosen in the machine panel.
- Hand crafting takes ingredients at queue time; no automatic crafting of intermediates (simpler, clearer).
- Machines draw power only while working (`wants`), so an idle factory shows zero demand.
- Start kit includes a Peat Engine plus peat to fuel it by hand, drills, kilns, runners, arms, posts, a brazier and a Field Station
  so the first automation loop is reachable within minutes.

## D6. Reference image quality
The images in `ref/` were compressed to keep the repo small and have lost quality. The owner supplied
the high-quality originals (12 screenshots) in the session chat; they are not committed (style reference
only, never copied). What they show and how it is used:
- Camera: high angle, ~55-65 deg pitch, fixed yaw, small character centred. -> `CONFIG.camera.pitchDeg = 58`.
- Foliage dither: canopies between camera and player show a fine static stipple (screen-door) with a soft
  edge; the canopy stays readable around the hole. -> Mode A, Bayer 8x8, maxFade 0.85.
- Cutaway: an enterable hut shows floor, far walls and props; roof and near walls are gone while inside.
  -> Mode B tags roof / wallNear / always.
- Palette: warm autumn (orange/yellow broadleaf, olive pines, golden grass), snow biome (white ground,
  snow-laden pines, blue shadows), light fog, warm fire light at night. -> theme.json palette and Sky.
- Our art stays procedural low-poly (leaf cards, cones, boxes); no textures, models or layouts are copied.

## D7 Freeing per-chunk foliage buffers
Foliage geometries share vertex/index attributes across chunks and own only `aFade`. three.js frees
every attribute on a geometry when it is disposed, so on chunk unload the shared attributes are
detached from the chunk geometry before `dispose()`. Reason: fixes the small GPU leak without copying
vertex data per chunk.

## D8 Ore stones on deposits
Deposit tiles get small low ore stones (InstancedMesh per chunk, tinted per resource) on about half
of their tiles, on top of the ground tint. They are cosmetic and built from the worldgen deposit map,
so they stay after a patch is mined out. They are low enough (about 0.11 m) to sit under runner tops.
Reason: patches read at a glance from the high camera at little cost. Also fixed: chunk unload must not
clear attributes of fully shared geometries (rocks, ore stones), only of meshes that own `aFade`.

## D9 Generated trees instead of hand-placed cards
User feedback: the trees looked bad (7 huge leaf cards around a stick; pines as faceted cones with
white snow caps). I looked online for a model. The best fit is ez-tree (D. Greenheck, MIT), a procedural
tree generator for three.js. Its npm build is 4 MB with embedded photo bark/leaf textures, and the
project rules ask for original procedural art. So I did not vendor it. Instead `src/render/treegen.js`
is our own generator that uses the same approach:
- broadleaf: trunk -> 6 limbs -> 4 twigs each, gnarled and tapered tubes with a bark texture, and
  about 110 leaf-spray cards (1 to 1.4 m, small leaves painted on a canvas) on the outer twigs;
- pine: straight trunk with 11 whorls of drooping needle fronds (a flat card plus a crossed card) and a
  leader; snowy pines use a needle texture with snow on the upper needles;
- leaf normals point away from the crown centre (and the double-sided flip is removed) so a crown is
  lit as a volume; vertex colours darken the inside of the crown;
- 2 variants per species are built at start; each tree also gets random rotation, height and crown tint
  (red / orange / gold for autumn trees).
Cost: about 940 triangles per broadleaf and 310 per pine (low quality: 550 and 158, with fewer limbs, whorls
and no crossed fronds). That is 118k vs 50k triangles in the close forest view, and 544k vs 123k in the
zoomed-out stress view. Per chunk there are 2 draw calls per species variant present (74 calls in the stress
view). Steady-state frame CPU stays ~1.5 ms + ~3 ms render submit; real-GPU FPS still needs a manual check.

## D10 Outside assets allowed; realistic look
User decision (2026-12-16): drop the "all art must be original, procedural or low-poly" rule and aim
for a realistic game using models found online. New rule (CLAUDE.md): outside assets are allowed when
their licence permits it (CC0 preferred, CC-BY/MIT with credit), each listed in `CREDITS.md`, files in
`assets/`. Kept on purpose: no Factorio or other commercial-game assets, names or text (including
`factorio_kb_slim/` and `ref/` images), because those are copyrighted and cannot be shipped.
First source: Poly Haven (CC0 photo-scanned models and PBR textures).

## D11 Foliage from scans via baked cards, not scanned trees
Poly Haven's tree scans are 2-17 million triangles each (real leaf and needle geometry), far too heavy for
hundreds of instanced trees. So `tools/bake_foliage.mjs` renders parts of them with an orthographic camera
into transparent card textures: a side view of a fir sapling becomes a fir frond (plus a snow variant, white
on the needles facing the camera, which face the sky once the card lies flat), and top-down patches of a
broadleaf canopy, clipped to ragged spheres and recoloured to autumn, become a 2x2 leaf-cluster atlas.
Our generated trees (D9) keep their shapes and costs and use these cards. Source scans stay in `.cache/`
(not committed); only the ~1.8 MB of baked PNGs are in `assets/foliage/`.

## D12 PBR lighting from an HDRI; textured terrain
- All materials are now MeshStandardMaterial (rough, non-metal by default), lit by a CC0 HDRI
  (autumn_hill_view, 1k .hdr, prefiltered with PMREM) as scene.environment. Sky scales
  environmentIntensity with daylight; the hemisphere light is weaker and mainly tints nights.
- Fixed: Sky used to set fog/background on a child group, so three.js ignored them (fog never showed).
  Lights stay in the session group; fog, background and environment are set on the scene.
- Terrain: four CC0 ground scans (leafy grass, forest leaves, rock ground, snow) blended per vertex by
  `aSplat` weights (forest where trees stand within 2 tiles, rock on slopes/shores/ore patches with the ore
  tint, snow by snowiness). Sampled in world space at two scales (one rotated) to hide tiling; normal maps
  blended in a world-aligned tangent frame. Diffuse 1k, normals resized to 512 (2.1 MB in total).
- Pines draw only the lower 60% of the trunk and wider fronds: a full trunk showed through the fronds
  as a pole from the high camera.

## D13 Scanned materials on the low-poly machines
The machine and Field Station models keep their shapes (built from primitives) but no longer look like
flat colour. `geom.part` tags every primitive with a surface class from its base colour (`aMat`: painted
metal, wood, brick, stone, plain), and `machineMaterial.js` projects a CC0 scan per class in model space
(one axis per face, picked from the model-space normal; the models have no UVs), with its normal map,
roughness and a little metalness for metal. Painted parts keep their colour with rust and grime from the
rust scan multiplied in. Facility parts get one material each (Mode B fades them separately).
Next step if wanted: replace individual machine models with modelled ones; the class system stays.

## D14 Real scanned models for six machines, camp props
Poly Haven has no factory machines, but it has worn real equipment that reads as our machines:
Peat Engine = portable generator, Drill = old drill press, Bench = tool cart, Crate = old military crate,
Brazier = barrel stove, Cable Post = pole + crossarm + insulators assembled from the modular electricity
poles kit. `tools/build_models.mjs` (gltf-transform, dev only) keeps the needed nodes, assembles the post,
simplifies to 900-3900 triangles and resizes textures to 512 (assets/models/, 4.4 MB). `modelFit.js` fits a
model to its footprint (turn the long side, uniform scale to ~92%, stand on y = 0); lamps sit just above the
model; the brazier flame moves to the stove rim; the loose drill-bit animation is not used with the press.
Kiln, windmill, flywheel, arm, beacon and runners keep primitive shapes with scanned materials (D13).
Camp props (barrel, propane tank, jerrycan, tyre) lie in clumps around spawn and rarely in the wild,
cosmetic only and hidden under buildings. Render-side random picks use well-separated hash seeds:
`hash2` mixes its seed weakly, so neighbouring seed numbers gave correlated choices (all props were
barrels). `hash2` itself is unchanged because worldgen and saves depend on it.

## D15 Detailed models for kiln, wind pump, flywheel, arm and beacon
No scans exist for these, so `machineModels.js` builds them in more detail from primitives (lathe, torus,
struts) using the scanned surface classes (D13): a bottle kiln in brick with iron hoops, a glowing fire
door and firewood; a farm wind pump (tapered lattice tower, gearbox head, tail vane, 16 pitched blades
between two rims); a spoked iron flywheel on cast pedestals over a slotted plinth; a yellow two-link arm
with a claw ending where the held item is drawn; a red/white lattice radio mast with a work platform and
antenna. The beacon also gets scanned extras (EXTRAS in buildings.js): an electrical cabinet at its foot
and a searchlight on the platform. Pivots of animated parts are unchanged (windRotor about x at the hub,
flyWheel about z at 0.95 m, armArm about y at the base).

## D16 Objectives and production counters
Goal checks live in the sim (`src/sim/objectives.js`, pure, saved as an index) so they are testable and
cannot drift from the rules; the UI only displays them. Condition types: place (kind, optionally fuelled /
working / powered), powered (any consumer has power), produced (item count), research (tech), beacon
(charge). `world.stats.produced` counts deposit mining, machine outputs, hand crafts and felled timber.
Older saves load with goal 1 and zero counters; goals already met complete within half a second.
The progression audit (tests/progression.test.js) checks that every tech is reachable, every recipe gets
unlocked, every item and machine can be made from raw resources, each deposit kind lies within 25 tiles
of spawn and 30+ trees within 30 tiles (5 seeds). It also reports the raw cost of the whole game:
about 2100 raw units (bog ore 1180, tinstone 760, fieldstone 160) for all research, the beacon and 150
charges. That is roughly 10-20 minutes of mining with 4-8 drills.
