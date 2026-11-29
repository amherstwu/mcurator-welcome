# WildTrace specimen models

Pipeline conventions (categories, LOD budgets, Tripo import, animation rules): see `docs/wildtrace/ASSET-PIPELINE.md` and `npx tsx scripts/wildtrace-phase09-pipeline-import.ts`. **Do not overwrite working GLBs**; keep Tripo sources separate from runtime `*_lod0` / `*_lod1_1k` pairs.

Drop the game-ready carp here:

`public/wildtrace/models/fish_carp_01.glb`

The riffle now instances `wt_fish_candidia_barbata`. This carp URL remains the older test slot (`BASE_URL + wildtrace/models/fish_carp_01.glb`).

Expected asset (not shipped in this repo):

- Format: GLB, Y-up, meters, origin at the bounding-box center
- Default mesh: `fish_carp_01_lod0.glb` (about 15,000 triangles)
- Length: about 0.98 m, height about 0.63 m, depth about 0.33 m
- The encounter scales the mesh to that length if the file differs slightly

This slot is for the stylized 3D specimen only. Real field photos stay in the private field notes and are never stored as this model.

Genus-level map stand-ins (when a pin is far or a mesh is missing) live in `public/wildtrace/encounter-icons/` and are listed in `docs/wildtrace/VISUAL-REFERENCE-CATALOG.md`.

## Fossil dig pins (map)

Excavated specimens already named `wt_fossil_*` bind to Wenshan fossil-zone dig sites through `PIN_ASSET` in `WildtraceMap.tsx`. Far pins use the matching encounter icon; near / selected pins load the GLB.

| Map site | Asset id | Encounter icon |
|----------|----------|----------------|
| `fossil-shale` | `wt_prop_shale_slab` (+ trilobite in sheet) | `elrathia` |
| `fossil-station` | `wt_prop_strata_station` | `strata` |
| `fossil-zuozhen` | `wt_fossil_cervus_zuozhen` | `cervus` |
| `fossil-ammonite` | `wt_fossil_asteroceras_obtusum` | `asteroceras` |
| `fossil-turritella` | `wt_fossil_turritella` | `turritella` |
| `fossil-scallop` | `wt_fossil_pectinidae` | `pecten` |
| `fossil-bones` | `wt_fossil_bone_fragments_scattered` | `fossilia` |
| `fossil-molar` | `wt_fossil_stegodon_orientalis_molar` | `stegodon` |
| `fossil-rhino` | `wt_fossil_nesorhinus_hayasakai` | `nesorhinus` |
| `fossil-rhino-skull` | `wt_fossil_nesorhinus_hayasakai_skull` | `nesorhinus` |
| `fossil-stegodon` | `wt_fossil_stegodon_orientalis_body` | `stegodon` |
| `fossil-deer-skull` | `wt_fossil_cervus_zuozhen_skull` | `cervus` |

New uploads must use `wt_fossil_<taxon>[_part]_lod{0,1_1k}.glb` before a dig pin can bind them.

## Garden decor, Kenney Nature Kit (CC0)

Field props converted from [Kenney Nature Kit](https://kenney.nl/assets/nature-kit) (Creative Commons CC0). Source OBJs → `scripts/convert-kenney-decor-to-glb.mjs` → `wt_decor_*_{lod0,lod1_1k}.glb`. Soft-normalized to ~0.75–1.35 m span. Used for the shop **Decor** tab and sanctuary placement.

| Asset id | Kenney source |
|----------|---------------|
| `wt_decor_mossy_rock` | `rock_smallA` |
| `wt_decor_stepping_stones` | `stone_smallFlatA` |
| `wt_decor_campfire` | `campfire_stones` |
| `wt_decor_mushroom` | `mushroom_redGroup` |
| `wt_decor_mushroom_tan` | `mushroom_tanGroup` |
| `wt_decor_lily_pad` | `lily_large` |
| `wt_decor_log_pile` | `log_stack` |
| `wt_decor_bush` / `wt_decor_bush_dense` | `plant_bush` / `plant_bushDetailed` |
| `wt_decor_stump` | `stump_round` |
| `wt_decor_pine_sapling` | `tree_pineSmallA` |
| `wt_decor_flower_pot` | `pot_small` |
| `wt_decor_trail_sign` | `sign` |
| `wt_decor_field_tent` | `tent_smallOpen` |
| `wt_decor_fence_gate` | `fence_gate` |
| `wt_decor_garden_statue` | `statue_head` |
| `wt_decor_flower_red` / `wt_decor_flower_yellow` | `flower_redA` / `flower_yellowA` |
| `wt_decor_tall_grass` | `grass_large` |
| `wt_decor_fallen_log_prop` | `log` |

## Garden decor, batch 1

Made by 3DMod Bot. Y-up, meters, origin at the bottom center. Phones load `lod1_1k`, including the den.

| Asset | Size as shipped | Garden fit |
|-------|-----------------|------------|
| `wt_decor_pond` | 1.20 m across, 11.6 cm tall, water at 2.9 cm | Left as shipped. A clear ripple disc covers the opaque teal. The lily pad stays in the mesh. |
| `wt_decor_den` | 1.09 m along +Z, front opening 0.42 m, back 0.36 m | Left as shipped. The v2 shell has no bark holes. The cub crawls in to nap. |
| `wt_decor_log_seat` | 0.45 m across, 0.39 m tall | Scaled to 0.75 so the seat is 29 cm. The cub hops up. |
| `wt_decor_food_bowl` | 0.25 m across, food baked in | Left as shipped. |
| `wt_decor_bamboo_fence` | 1.00 m along +X, 0.50 m tall | Tiled around the island at 1.00 m with about 2.5 mm of overlap. |
| `wt_decor_wildflower_patch` | 0.50 × 0.29 × 0.42 m | Left as shipped. |

## Taiwan companions

Pangolin, Kinmen otter, and macaque use the same axes and origin as the bear, and the garden does not scale them. Held hangs about 24 cm and uses the same scruff lift. Pangolin and otter fit the den. The otter plays at the pond rim. The macaque prefers the log seat. Neck wear is scaled from each animal's neck ring against the cat's.

## Formosan black bear

`wt_avatar_formosanbear` is 0.41 m wide, 0.60 m tall, and 0.89 m long. Y-up, feet at the origin, facing +Z. It is already scaled against the leopard cat, so the garden does not scale it again. The walk clip is re-grounded, so it is not lifted. Held hangs about 24 cm under the origin and uses the same scruff lift as the cat. Neck wear uses `tripo::Head_1` at 1.6 times the cat. The bear does not fit the den mouth or the log stool, so it rests beside them. Diet: fruit, honey, insects, bamboo shoots. The affinity rule stays at 5, and the demo can select it.

## Player avatar

Made by 3DMod Bot in Tripo, asset id `wt_avatar_leopardcat`.

| File | Use |
|------|-----|
| `wt_avatar_leopardcat_lod0.glb` | 15k triangles, 2K base color, capable devices |
| `wt_avatar_leopardcat_lod1_1k.glb` | 5k triangles, 1K maps, phones and low-end devices |

Both files are glTF, Y-up, meters. The origin is at the soles and centered. Rest height is 0.50 m to the ear tips. The head faces glTF +Z. Clips, all 30 fps: `walk` (2.53 s, loop), `idle` (2.40 s, loop), `eat` (2.00 s, loop), `happy` (1.20 s, once), `held` (1.60 s, loop), and `land` (0.60 s, once). Crossfades are about 0.2 s. The walk is re-grounded, so the paws stay within about 0.3 cm of the floor and the body bobs about 2.4 cm. There is no extra lift while walking. `held` rotates the root and hangs the hind end about 24 cm under the origin, so that pose is lifted at the scruff. If neither file loads, the marker keeps the procedural cub.

## P0 exhibits

Made by 3DMod Bot in Tripo. Static meshes, Y-up, meters, origin at the bottom center. Animals face +Z. Phones load the `lod1_1k` file. Capable devices load `lod0`. Each file is fetched only when its marker or inspect view opens.

| Asset id | Exhibit | Game size |
|----------|---------|-----------|
| `wt_fossil_elrathia_kingii` | Trilobite, exposed state. The bedding slider lifts it out of the slab. | 10 cm, 2.5× a typical shell |
| `wt_fossil_asteroceras_obtusum` | Ammonite standing on its keel, ribbed face toward +Z | 15 cm |
| `wt_prop_shale_slab` | Closed shale slab. A clipping plane splits it along the bedding. | 0.60 × 0.10 × 0.49 m |
| `wt_prop_fallen_log` | Fallen log. A generated chip peels back to show the beetle. | 2.0 m |
| `wt_insect_serrognathus_titanus_m` | Male stag beetle | 6.5 cm |
| `wt_insect_serrognathus_titanus_f` | Female stag beetle | 4.0 cm |
| `wt_prop_strata_station` | Strata kiosk. Highlight bands mark three layers. | 2.0 m tall |
| `wt_fish_candidia_barbata` | Taiwan stream fish. Three clones swim the riffle. | 12 cm |

## P1 batch 1

Made by 3DMod Bot in Tripo. Same axis and LOD rules as the P0 exhibits. Phones use `lod1_1k`. The bone scatter is one mesh; snapping waits for a later split (`bonePiecesAreSeparate` stays false).

| Asset id | Exhibit | Game size |
|----------|---------|-----------|
| `wt_plant_sphaeropteris_lepifera_frond` | Tree fern, open crown | 3 m |
| `wt_plant_sphaeropteris_lepifera_crozier` | Same plant, four fiddleheads | 3 m |
| `wt_plant_pteris_semipinnata` | Half-pinnate fern | 60 cm |
| `wt_insect_trypoxylus_dichotomus_m` | Male horned beetle | 7 cm |
| `wt_insect_trypoxylus_dichotomus_f` | Female horned beetle | 4.5 cm |
| `wt_insect_psacothea_hilaris` | Yellow-spotted longhorn | 2.5 cm |
| `wt_fish_oreochromis_niloticus` | Nile tilapia, introduced. Pivot shifted to the body center. | 25 cm |
| `wt_crustacean_geothelphusa_miyazakii` | Marsh crab | 8 cm claw span |
| `wt_fossil_turritella` | Zuozhen turret snail | 8 cm |
| `wt_fossil_pectinidae` | Zuozhen scallop, one piece | 10 cm |
| `wt_fossil_cervus_zuozhen` | Single antler | 60 cm |
| `wt_fossil_nesorhinus_hayasakai` | Living-look rhino reveal, about 1:2 | 1.5 m |
| `wt_fossil_bone_fragments_scattered` | Seven fragments in one mesh | 50 cm scatter |

## P1 batch 2

Made by 3DMod Bot in Tripo. Same axis and LOD rules as the earlier exhibits. Animals face +Z. Origins are bottom-center unless a row says otherwise. Phones load `lod1_1k`. Capable devices load `lod0`.

Protected species are guide entries only. The map keeps the existing blurred circle and does not place a pin on them.

| Asset id | Exhibit | Game size |
|----------|---------|-----------|
| `wt_amphibian_bufo_bankorensis` | Bankor toad, forest edge | 11 cm |
| `wt_amphibian_fejervarya_limnocharis` | Paddy frog, stream margin | 5.0 cm |
| `wt_amphibian_hylarana_latouchii` | Latouche frog | 5.0 cm |
| `wt_amphibian_kurixalus_idiootocus` | Temple treefrog | 3.5 cm |
| `wt_amphibian_zhangixalus_prasinatus` | Emerald treefrog, protected rank III, blurred guide entry | 5.0 cm |
| `wt_amphibian_zhangixalus_taipeianus` | Taipei treefrog, protected rank III, blurred guide entry | 4.2 cm |
| `wt_arachnid_nephila_pilipes` | Female golden orb-weaver. The mesh has no web; the scene draws one. | 15 cm leg span |
| `wt_bird_alcedo_atthis` | Common kingfisher, upright on a twig that is part of the mesh. Origin is the bottom of the twig. | 17 cm |
| `wt_bird_gorsachius_melanolophus` | Malayan night heron | 47.5 cm |
| `wt_bird_myophonus_insularis` | Taiwan whistling thrush | 29 cm |
| `wt_bird_nycticorax_nycticorax` | Black-crowned night heron | 60 cm |
| `wt_bird_psilopogon_nuchalis` | Taiwan barbet | 21.5 cm |
| `wt_bird_pycnonotus_sinensis` | Light-vented bulbul | 19 cm |
| `wt_bird_spilornis_cheela` | Crested serpent eagle, protected rank II, blurred guide entry | 65 cm |
| `wt_bird_urocissa_caerulea` | Taiwan blue magpie, protected rank III, blurred guide entry | 65 cm |
| `wt_fish_acrossocheilus_paradoxus` | Taiwan torrent barb. Belly-line origin. | 15 cm |
| `wt_fish_cyprinus_rubrofuscus` | Wild-type carp in the riffle school. Belly-line origin. | 45 cm |
| `wt_fish_formosania_lacustris` | Taiwan hillstream loach. Belly-line origin. | 10 cm |
| `wt_fish_mugil_cephalus` | Flathead mullet | 40 cm |
| `wt_fish_periophthalmus_modestus` | Mudskipper on the estuary bar. Pectoral-fin origin. Marked unconfirmed in the Wenshan core. | 8.0 cm |
| `wt_fish_rhinogobius_yangminshanensis` | Yangmingshan goby | 5.5 cm |
| `wt_fossil_stegodon_orientalis_body` | Living-look oriental stegodon on the Zuozhen table, about 1:2. The reveal is a side view so the tusks stay in frame. | 1.40 m tall, 2.79 m long including the tusks |

## Batch 3b

Made by 3DMod Bot in Tripo. Same axis and LOD rules. All 21 meshes now have both files. Phones load `lod1_1k`. Capable devices load `lod0`.

| Asset id | Exhibit | Game size |
|----------|---------|-----------|
| `wt_fossil_stegodon_orientalis_molar` | Isolated stegodon tooth on the Zuozhen table. Opens the living body. | 40 cm |
| `wt_insect_euphaea_formosa` | Formosan damselfly on a stream stone | 4.5 cm |
| `wt_insect_idea_leuconoe` | Paper kite. One material, so the mesh is made semi-transparent in the scene. | 12 cm wingspan |
| `wt_insect_kallima_inachus_closed` | Oakleaf at rest. Not the same scale as the open pose. | 6.5 cm |
| `wt_insect_kallima_inachus_open` | Oakleaf with wings open. The slider crossfades without rescaling. | 8.5 cm wingspan |
| `wt_insect_luciola_kagiana` | Firefly, tilted hover, origin at the lowest point. The tail lamp pulses at dusk. | 11 mm tall, body about 12 mm |
| `wt_mammal_callosciurus_erythraeus` | Red-bellied squirrel, feet on the ground | 35 cm to the tail tip |
| `wt_mammal_paguma_larvata` | Masked palm civet, dusk encounter | 65 cm head-body |
| `wt_mammal_petaurista_grandis_perch` | Giant flying squirrel. Origin is the hanging tail tip, so a branch sits at the body. | 95 cm |
| `wt_mammal_petaurista_grandis_glide` | Same animal gliding. Origin is the lowest airborne point. A short arc plays in the scene. | 95 cm |
| `wt_plant_alsophila_spinulosa_frond` | Spiny tree fern, whole young plant | 3 m |
| `wt_plant_alsophila_spinulosa_crozier` | One spiny stipe, shown as a close detail, not a whole-tree swap | 1.8 m |
| `wt_plant_angiopteris_lygodiifolia` | Giant fern clump | 1.6 m |
| `wt_plant_bischofia_javanica` | Bishop wood, young trail tree | 6 m |
| `wt_plant_broussonetia_papyrifera` | Paper mulberry. Fruits are oversized on purpose. | 4.5 m |
| `wt_plant_camphora_officinarum` | Camphor tree. The scene recenters the mesh, including the LOD1 vertical drift. | 6 m |
| `wt_plant_hibiscus_taiwanensis_pale` | Taiwan cotton rose, pale flowers. Same height as the deep form. | 2.5 m |
| `wt_plant_hibiscus_taiwanensis_deep` | Same shrub, deep flowers. Cleaner mesh. They crossfade as the day goes on. | 2.5 m |
| `wt_reptile_diploderma_swinhonis` | Swinhoe's tree lizard, male display color | 25 cm |
| `wt_reptile_mauremys_sinensis` | Chinese stripe-necked turtle. Watch from the bank. | 22 cm |
| `wt_reptile_trimeresurus_stejnegeri` | Bamboo pit viper. The encounter says to keep distance and only watch or photograph. | 36 cm coil |

## Batch 5

Made by 3DMod Bot in Tripo. Same LOD rules. All 16 meshes now have both files. Phones load `lod1_1k`. Capable devices load `lod0`.

| Asset id | Exhibit | Game size |
|----------|---------|-----------|
| `wt_fossil_bone_fragments_01` | Zuozhen rib. Tap to snap onto a faint slot. Shared tan gloss. | 22 cm |
| `wt_fossil_bone_fragments_02` | Vertebra | 10 cm |
| `wt_fossil_bone_fragments_03` | Shaft | 15 cm |
| `wt_fossil_bone_fragments_04` | Distal end, condyles down | 12 cm |
| `wt_fossil_bone_fragments_05` | Second rib | 22 cm |
| `wt_fossil_bone_fragments_06` | Scapula | 15 cm |
| `wt_fossil_bone_fragments_scattered` | Overview of the old single scatter, kept as fallback | 50 cm |
| `wt_fossil_cervus_zuozhen_skull` | Deer skull after the antler. Snout toward +Z. Turntable. | 30 cm |
| `wt_fossil_nesorhinus_hayasakai_skull` | Rhino skull, nasal boss, no keratin horn. Opens the living reveal. | 60 cm |
| `wt_cnidarian_palythoa_tuberculosa` | Later tide-pool preview, not a Wenshan site | colony |
| `wt_crustacean_grapsus_albolineatus` | Mottled shore crab, same future coast | shore crab |
| `wt_crustacean_tetraclita_japonica` | Barnacle cluster. Rock base lifted in the material. | cluster |
| `wt_echinoderm_heliocidaris_crassispina` | Sea urchin | urchin |
| `wt_fish_abudefduf_vaigiensis` | Sergeant. Belly origin, centered for the view. Grey-blue tail. | damselfish |
| `wt_fish_pomacentrus_coelestis` | Neon damselfish. Belly origin, centered. | damselfish |
| `wt_mollusc_saccostrea_cucullata` | Oyster cluster. Rock base lifted in the material. | cluster |
| `wt_mollusc_sepioteuthis_lessoniana` | Reef squid. Head and arms toward +Z. Ventral origin, fin ripple, slight translucency. | 40 cm |
