import * as server from "@minecraft/server";

import { world, system } from "@minecraft/server";

system.runInterval(() => {
    for (const player of world.getPlayers({ tags: ["man"] })) {
        const x = Math.floor(player.location.x);
        const y = Math.floor(player.location.y);
        const z = Math.floor(player.location.z);
        
        player.runCommandAsync(`titleraw @a actionbar {"rawtext":[{"text":"逃走者"},{"selector":"@a[tag=man]"},{"text":"\n現在地 ${x}, ${y}, ${z}"}]}`);
    }
}, 0);