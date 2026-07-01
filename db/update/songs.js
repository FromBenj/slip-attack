import fs from 'fs/promises';
import {rename} from 'fs/promises';
import path from "node:path";

const root = process.cwd();
const folderPath = path.join(root, 'public', 'music');

export default async function getSongs() {
    const customTitles = await setCustomTitles();
    if (!customTitles) return null;

    return customTitles.map((t) => {
        return {link: t};
    })
}

async function getInitialTitles() {
    try {
        return await fs.readdir(folderPath);
    } catch (err) {
        if (err.code === 'ENOENT') {
            console.error('Folder not found: ', folderPath);
        } else {
            console.error('Error reading folder: ', err);
        }
        return null;
    }
}

async function setCustomTitles() {
    const initials = await getInitialTitles();
    if (!initials) return null;

    return Promise.all(initials.map(async (t) => {
        const newTitle = t.toLowerCase().trim().replace(/ /g, "-").replace(/--+/g, "-");
        await rename(
            path.join(folderPath, t),
            path.join(folderPath, newTitle)
        );

        return newTitle;
    }))
}

