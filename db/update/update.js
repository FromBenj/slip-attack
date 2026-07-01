import db from "../db.js";
import players from "./players.js";
import questions from "./questions.js";
import getSongs from "./songs.js";

let newPlayers = 0;
let newQuestions = 0;
let newSongs = 0;

const insertPlayer = db.prepare(`
    INSERT OR IGNORE INTO players (name, avatar, score)
    VALUES (@name, @avatar, @score)
`);
const insertQuestion = db.prepare(`
    INSERT OR
    iGNORE INTO questions (title, answer, difficulty)
    VALUES (@title, @answer, @difficulty)
`);

const insertSong = db.prepare(`
    INSERT OR
    IGNORE INTO songs (link)
    VALUES (@link)
`);

const updatePlayers = db.transaction((players) => {
    for (const player of players) {
        const p = insertPlayer.run(player);
        if (!!p.lastInsertRowid) newPlayers++;
    }
});

const updateQuestions = db.transaction((questions) => {
    for (const question of questions) {
        const q = insertQuestion.run(question);
        console.log(q)
        if (!!q.lastInsertRowid) newQuestions++;
    }
});

const updateSongs = db.transaction((songs) => {
    for (const song of songs) {
        const s = insertSong.run(song);
        if (!!s.lastInsertRowid) newSongs++;
    }
});


updatePlayers(players);
updateQuestions(questions);
const songs = await getSongs();
updateSongs(songs);

console.log('✅ updated');
console.log(`${newPlayers} new players and ${newQuestions} new questions and ${newSongs} new songs`);

db.close();
