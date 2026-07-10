import { createAvatar } from '@dicebear/core';
import { adventurerNeutral } from '@dicebear/collection';
import fs from 'fs';
import path from "node:path";

const root = process.cwd();
const outputDir = path.join(root, 'public', 'images', 'avatars');
fs.mkdirSync(outputDir, { recursive: true });

for (let i = 0; i < 100; i++) {
    const seed = `avatar-${i}`;
    const svg = createAvatar(adventurerNeutral, { seed }).toString();
    fs.writeFileSync(`${outputDir}/${seed}.svg`, svg);
}

console.log('Generated 100 avatars');
