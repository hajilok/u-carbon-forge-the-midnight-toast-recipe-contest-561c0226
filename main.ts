// SPDX-License-Identifier: MIT
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = `Midnight Salted Honey-Cinnamon Crust Toast
1 slice brioche; 1 tsp soft butter; 2 tsp honey; 1/4 tsp ground cinnamon; pinch flaky sea salt.
Butter both sides in a thin film. Toast in a dry pan over medium heat 90 seconds, until the underside is deep gold. Flip and lower the heat; drizzle honey edge to edge, dust with cinnamon, and cook 30-45 seconds until it bubbles and turns amber at the rim. Scatter salt and rest 1 minute.
The honey sets into a crackling shell over a pillowy centre—warm spice first, then butter, with salt sparks that keep the sweetness awake.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
