const audio = document.getElementById("audio");

const cover = document.getElementById("cover");
const title = document.getElementById("title");
const artist = document.getElementById("artist");

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

const progress = document.getElementById("progress");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");

const volume = document.getElementById("volume");
const playlist = document.getElementById("playlist");
const autoplayBtn = document.getElementById("autoplay");

// Songs
const songs = [
    {
        title: "Dreams",
        artist: "Joakim Karud",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        cover: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=500"
    },
    {
        title: "Summer Vibes",
        artist: "Audio Library",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        cover: "https://images.unsplash.com/photo-1500534623283-312aade485b7?w=500"
    },
    {
        title: "Night Drive",
        artist: "Unknown Artist",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
        cover: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500"
    },
    {
        title: "Ocean Waves",
        artist: "Relaxing Music",
        src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3",
        cover: "https://images.unsplash.com/photo-1500375592092-40eb2168fd21?w=500"
    }
];

let songIndex = 0;
let isPlaying = false;
let autoplay = false;

function formatTime(time) {
    if (!Number.isFinite(time)) return "0:00";

    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);

    return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function loadSong(index) {
    const song = songs[index];

    title.textContent = song.title;
    artist.textContent = song.artist;
    cover.src = song.cover;

    audio.src = song.src;

    renderPlaylist();
    progress.value = 0;
    currentTime.textContent = "0:00";
    duration.textContent = "0:00";
}

function playSong() {
    audio.play().then(() => {
        isPlaying = true;
        playBtn.innerHTML = '<i class="fa-solid fa-pause"></i>';
        cover.classList.add("playing");
    }).catch(error => {
        console.error("Unable to play audio:", error);
    });
}

function pauseSong() {
    audio.pause();

    isPlaying = false;

    playBtn.innerHTML = '<i class="fa-solid fa-play"></i>';
    cover.classList.remove("playing");
}

playBtn.addEventListener("click", () => {
    if (isPlaying) {
        pauseSong();
    } else {
        playSong();
    }
});

function nextSong() {
    songIndex++;

    if (songIndex >= songs.length) {
        songIndex = 0;
    }

    loadSong(songIndex);
    playSong();
}

function prevSong() {
    songIndex--;

    if (songIndex < 0) {
        songIndex = songs.length - 1;
    }

    loadSong(songIndex);
    playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

audio.addEventListener("timeupdate", () => {
    if (audio.duration) {
        progress.value =
            (audio.currentTime / audio.duration) * 100;

        currentTime.textContent = formatTime(audio.currentTime);
    }
});

audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
});

progress.addEventListener("input", () => {
    if (audio.duration) {
        audio.currentTime =
            (progress.value / 100) * audio.duration;
    }
});

volume.addEventListener("input", () => {
    audio.volume = volume.value;
});

audio.volume = volume.value;

autoplayBtn.addEventListener("click", () => {
    autoplay = !autoplay;

    autoplayBtn.classList.toggle("active", autoplay);

    autoplayBtn.innerHTML = autoplay
        ? '<i class="fa-solid fa-repeat"></i> Autoplay: On'
        : '<i class="fa-solid fa-repeat"></i> Autoplay: Off';
});

audio.addEventListener("ended", () => {
    if (autoplay) {
        nextSong();
    } else {
        pauseSong();
    }
});

function renderPlaylist() {
    playlist.innerHTML = "";

    songs.forEach((song, index) => {
        const songElement = document.createElement("div");

        songElement.className =
            `song ${index === songIndex ? "active" : ""}`;

        songElement.innerHTML = `
            <span class="number">${index + 1}</span>

            <div class="details">
                <h4>${song.title}</h4>
                <p>${song.artist}</p>
            </div>

            <i class="fa-solid fa-music"></i>
        `;

        songElement.addEventListener("click", () => {
            songIndex = index;
            loadSong(songIndex);
            playSong();
        });

        playlist.appendChild(songElement);
    });
}

loadSong(songIndex);