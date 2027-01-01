# Poly Haven CC0 assets (v2.1.9 realistic-light)

All assets from Poly Haven, licence CC0 1.0 (https://polyhaven.com/license).
Downloaded 2026-12-28 via api.polyhaven.com / dl.polyhaven.org, then
simplified (<3,100 triangles each), quantized GLB, textures resized
(ground/asphalt 1024px, everything else 512px or less).

Textures:
- forest_ground_04 — https://polyhaven.com/a/forest_ground_04 (ground, 1024)
- asphalt_02 — https://polyhaven.com/a/asphalt_02 (road, 1024)
- bark_brown_01 — https://polyhaven.com/a/bark_brown_01 (bark, 512)

Models (diffuse 512, moss alpha 256):
- rock_07 — https://polyhaven.com/a/rock_07 (14,844 -> 2,226 tris)
- rock_09 — https://polyhaven.com/a/rock_09 (12,416 -> 2,234 tris)
- dead_tree_trunk — https://polyhaven.com/a/dead_tree_trunk (101,802 -> 3,054 tris, fallen log)
- tree_stump_01 — https://polyhaven.com/a/tree_stump_01 (41,046 -> 2,460 tris)
- fern_02 — https://polyhaven.com/a/fern_02 (6,232 -> 1,869 tris)
- moss_01 — https://polyhaven.com/a/moss_01 (204 tris)

## v2.2.0-preview crash-site showcase (2026-12-28)
- tree_small_02 — https://polyhaven.com/a/tree_small_02 (trunk+branches 123,107 -> 2,168 tris; leaves as 512px alpha cards)
- shrub_03 — https://polyhaven.com/a/shrub_03 (8,287 -> 2,899 tris, diffuse+alpha 512)
- grass_medium_02 — https://polyhaven.com/a/grass_medium_02 (7,842 -> 2,352 tris, diffuse+alpha 512)
Plus concentrated reuse of rock_07/rock_09/dead_tree_trunk/tree_stump_01/
fern_02/moss_01 and forest_ground_04 above. All CC0 1.0.

## v2.5.7-preview downloaded world (2027-01-01)
All Poly Haven CC0 1.0 (https://polyhaven.com/license), downloaded
2026/27 via api.polyhaven.com, glTF 1K, simplified distant repeats
(rock_face 20-30k -> ~7-9k tris, rock_moss_set 63k -> ~8k,
shrub_04 27k -> ~7k, grass 25k -> ~7k, fern 6k -> ~3k),
textures 512px models / 1024px diffuse PBR surfaces.
Models: rock_face_01, rock_face_02, rock_moss_set_01, shrub_04,
fern_02, grass_medium_01, plastic_monobloc_chair_01,
small_wooden_table_01, vintage_electric_kettle, wooden_crate_01,
barrel_03, wooden_bucket_01, planter_pot_clay
(each https://polyhaven.com/a/<name>).
Textures (diffuse+normal+roughness): mossy_rock, cliff_side,
leafy_grass, forest_ground_05, red_laterite_soil_stones,
mossy_stone_wall, dark_wooden_planks, concrete_moss.
Rejected as too heavy: shrub_01 (156k tris), bananas (47k),
island/jacaranda trees (huge blend files).
