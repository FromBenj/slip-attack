import Database from 'better-sqlite3';

const db = new Database('./game.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS players
  (
    id      INTEGER PRIMARY KEY AUTOINCREMENT,
    name    TEXT UNIQUE,
    avatar  TEXT,
    score INTEGER
  )
`);

db.exec(`
    CREATE TABLE IF NOT EXISTS questions (
        id         INTEGER PRIMARY KEY AUTOINCREMENT,
        title      TEXT UNIQUE,
        answer     TEXT,
        difficulty INTEGER
    )
`);

db.exec(`
    CREATE TABLE IF NOT EXISTS songs (
        id         INTEGER PRIMARY KEY AUTOINCREMENT,
        link      TEXT UNIQUE
    )
`);

export default db;
