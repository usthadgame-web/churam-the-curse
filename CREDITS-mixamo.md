# Mixamo character credits — CHURAM v2.2.1-preview

Realistic characters and animations downloaded from Mixamo
(https://www.mixamo.com, Adobe) under Ameen's signed-in account,
2026-12-29, and converted/compressed in-house for mobile:

- Brian (Breathing Idle / Walking / Running) — hero
- Leonard (Neutral Idle / Old Man Walk) — Abbas Kai
- Sophie (Idle / Female Walk) — Meenoli
- Swat Guy (Rifle Walk file; mesh has no rifle geometry, Brian
  idle/walk retargeted by bone name) — Pappu, the guard

FBX (48–115 MB each, 4K textures) -> simplified quantized
meshopt-compressed GLB (hero 14,483 tris; NPCs ~7.8k tris),
512px textures (256px hair), Kerala clothing tints.
Meshopt decoder: meshoptimizer by Arseny Kapoulkine (MIT).

Update v2.2.5-preview (2026-12-29): Brian also uses Mixamo
Jump / Falling Idle / Landing / Punching / Cross Punch /
Standing Melee Attack Horizontal / Running Jump, converted
animation-only into the same hero GLB (attack clips upper-body
only, root translation stripped; game physics owns position).
