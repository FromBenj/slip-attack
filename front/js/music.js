import Plyr from 'plyr';
import axios from "axios";
import gsap from "gsap";


export default async function setMusicPlyr() {
    const musicArea = document.getElementById("music-player");
    if (!musicArea) return;

    const musicPlayer = new Plyr(musicArea, {
        controls: [],
        autoplay: false,
    });

    const songs = await getSongs();
    if (!songs || songs.length === 0) return;

    randomSource(musicPlayer, songs);
    customPlayerButton(musicPlayer, songs);
}

async function getSongs() {
    return await axios.get("/api/songs")
        .then((res) => {
            return res.data;
        })
        .catch((err) => {
            console.log("Error when fetching songs: ", err);
            return null;
        })
}

function randomSource(musicPlayer, songs) {
    const name = songs[Math.floor(Math.random() * songs.length)].link;
    const folder = "/music/";

    musicPlayer.source = {
        type: 'audio',
        sources: [{src: folder + name, type: 'audio/mp3'}],
    };
}

function customPlayerButton(musicPlayer, songs) {
    const btn = document.getElementById('player-button');
    if (!btn) return;

    btn.addEventListener('click', () => {
        musicPlayer.togglePlay();
    });

    musicPlayer.on('play', () => {
        gsap.to(btn, {
            rotation: 360,
            scale: 1.5,
            duration: 0.4,
            ease: "power2.in",
        });
    });

    musicPlayer.on('pause', () => {
        gsap.to(btn, {
            rotation: -360,
            scale: 1,
            duration: 0.4,
            ease: "power2.out",
        });
    });

    musicPlayer.on('ended', () => {
        randomSource(musicPlayer, songs);
        musicPlayer.once('ready', () => {
            musicPlayer.play();
        });
    });
}
