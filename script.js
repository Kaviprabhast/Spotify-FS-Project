const songs = [
    { title: "Malargale Malargale Flute", src: "Malargale Malargale Flute.mp3" },
    { title: "Jai Ho", src: "Jai Ho.mp3" },
    { title: "Konja-Naal-Poru-Thalaivaa", src: "Konja-Naal-Poru-Thalaivaa.mp3" },
    { title: "Rasaali", src: "Rasaali.mp3" }
];

let currentSongIndex = 0;
const audio = new Audio(songs[currentSongIndex].src);
let isPlaying = false;

const volumeControl = document.querySelector("#volumeControl");
volumeControl.addEventListener("input", () => {
    audio.volume = volumeControl.value / 100;
});

const playButton = document.querySelector("#playPause");
const prevButton = document.querySelector("#prev");
const nextButton = document.querySelector("#next");
const progressBar = document.querySelector(".progress");
const songTitle = document.querySelector("#songTitle");

songTitle.textContent = songs[currentSongIndex].title;

playButton.addEventListener("click", () => {
    if (isPlaying) {
        audio.pause();
        playButton.textContent = "▶️"; 
    } else {
        audio.play();
        playButton.textContent = "⏸️"; 
    }
    isPlaying = !isPlaying;
});

audio.addEventListener("timeupdate", () => {
    const progress = (audio.currentTime / audio.duration) * 100;
    progressBar.value = progress;
});

progressBar.addEventListener("input", () => {
    audio.currentTime = (progressBar.value / 100) * audio.duration;
});

nextButton.addEventListener("click", () => {
    currentSongIndex = (currentSongIndex + 1) % songs.length;
    switchSong();
});

prevButton.addEventListener("click", () => {
    currentSongIndex = (currentSongIndex - 1 + songs.length) % songs.length;
    switchSong();
});

function switchSong() {
    audio.src = songs[currentSongIndex].src;
    songTitle.textContent = songs[currentSongIndex].title;
    audio.play();
    isPlaying = true;
    playButton.textContent = "⏸️"; 
}

function musicAction(action, callback) {
    console.log(`Performing: ${action}`);
    callback();
}

musicAction("Play", () => {
    console.log("🎵 Music is now playing...");
});

musicAction("Pause", () => {
    console.log("⏸️ Music is paused.");
});

let play = () => console.log("Playing music...");
let pause = () => console.log("Pausing music...");
play(); 

const MusicPlayer = {
    play: function() {
        console.log("🎵 Playing music...");
    },
    pause: function() {
        console.log("⏸️ Pausing music...");
    },
    stop: function() {
        console.log("⏹️ Stopping music...");
    }
};

MusicPlayer.play(); 
MusicPlayer.pause(); 

function Song(title, artist) {
    this.title = title;
    this.artist = artist;
}

Song.prototype.play = function() {
    console.log(`🎵 Playing: ${this.title} by ${this.artist}`);
};

const song1 = new Song("Shape of You", "Ed Sheeran");
const song2 = new Song("Blinding Lights", "The Weeknd");

song1.play(); 
song2.play(); 

