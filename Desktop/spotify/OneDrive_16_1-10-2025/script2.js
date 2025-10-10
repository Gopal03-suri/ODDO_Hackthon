console.log("Welcome to Spotify");

// Initialize variables
let songIndex = 0;
let audioElement = new Audio('../songs/OneDrive_18_1-10-2025/1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let gif = document.getElementById('gif');
let masterSongName = document.getElementById('masterSongName');
let artistName = document.getElementById('artistName');
let currentTime = document.getElementById('currentTime');
let duration = document.getElementById('duration');
let volumeBar = document.getElementById('volumeBar');
let volumeIcon = document.getElementById('volumeIcon');
let songItems = Array.from(document.getElementsByClassName('songItem'));

// Playlist and controls
let isShuffled = false;
let isRepeated = false;
let isAutoplay = true;

let songs = [
    {songName: "Warriyo - Mortals", artist: "NCS Release", filePath: "../songs/OneDrive_18_1-10-2025/1.mp3", coverPath: "../covers/OneDrive_17_1-10-2025/1.jpg"},
    {songName: "Cielo - Huma-Huma", artist: "NCS Release", filePath: "../songs/OneDrive_18_1-10-2025/2.mp3", coverPath: "../covers/OneDrive_17_1-10-2025/2.jpg"},
    {songName: "DEAF KEV - Invincible", artist: "NCS Release", filePath: "../songs/OneDrive_18_1-10-2025/3.mp3", coverPath: "../covers/OneDrive_17_1-10-2025/3.jpg"},
    {songName: "Different Heaven - My Heart", artist: "NCS Release", filePath: "../songs/OneDrive_18_1-10-2025/4.mp3", coverPath: "../covers/OneDrive_17_1-10-2025/4.jpg"},
    {songName: "Janji - Heroes Tonight", artist: "NCS Release", filePath: "../songs/OneDrive_18_1-10-2025/5.mp3", coverPath: "../covers/OneDrive_17_1-10-2025/5.jpg"},
    {songName: "Rabba - Salam-e-Ishq", artist: "Bollywood", filePath: "../songs/OneDrive_18_1-10-2025/6.mp3", coverPath: "../covers/OneDrive_17_1-10-2025/6.jpg"},
    {songName: "Electro-Light - Symbolism", artist: "NCS Release", filePath: "../songs/OneDrive_18_1-10-2025/7.mp3", coverPath: "../covers/OneDrive_17_1-10-2025/7.jpg"},
    {songName: "K-391 - Summertime", artist: "NCS Release", filePath: "../songs/OneDrive_18_1-10-2025/8.mp3", coverPath: "../covers/OneDrive_17_1-10-2025/8.jpg"},
    {songName: "Ahrix - Nova", artist: "NCS Release", filePath: "../songs/OneDrive_18_1-10-2025/9.mp3", coverPath: "../covers/OneDrive_17_1-10-2025/9.jpg"},
    {songName: "Audio Spectrum - Limitless", artist: "NCS Release", filePath: "../songs/OneDrive_18_1-10-2025/10.mp3", coverPath: "../covers/OneDrive_17_1-10-2025/10.jpg"},
];

// Initialize song list
songItems.forEach((element, i) => {
    element.getElementsByTagName("img")[0].src = songs[i].coverPath;
    element.getElementsByClassName("songName")[0].innerText = songs[i].songName;
});

// Format time
const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
};

// Update song info
const updateSongInfo = () => {
    masterSongName.innerText = songs[songIndex].songName;
    artistName.innerText = songs[songIndex].artist;
};

// Play/Pause functionality
masterPlay.addEventListener('click', () => {
    if(audioElement.paused || audioElement.currentTime <= 0){
        audioElement.play();
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
        gif.style.opacity = 1;
    } else {
        audioElement.pause();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity = 0;
    }
});

// Time update
audioElement.addEventListener('timeupdate', () => {
    const progress = parseInt((audioElement.currentTime/audioElement.duration) * 100);
    myProgressBar.value = progress;
    currentTime.innerText = formatTime(audioElement.currentTime);
});

// Duration loaded
audioElement.addEventListener('loadedmetadata', () => {
    duration.innerText = formatTime(audioElement.duration);
});

// Progress bar change
myProgressBar.addEventListener('change', () => {
    audioElement.currentTime = myProgressBar.value * audioElement.duration/100;
});

// Volume control
volumeBar.addEventListener('input', () => {
    audioElement.volume = volumeBar.value / 100;
    if(volumeBar.value == 0) {
        volumeIcon.classList.replace('fa-volume-up', 'fa-volume-mute');
    } else {
        volumeIcon.classList.replace('fa-volume-mute', 'fa-volume-up');
    }
});

// Set initial volume
audioElement.volume = 0.5;

// Song item play buttons
const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        element.classList.remove('fa-pause-circle');
        element.classList.add('fa-play-circle');
    });
};

Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
    element.addEventListener('click', (e) => {
        makeAllPlays();
        songIndex = parseInt(e.target.id);
        e.target.classList.remove('fa-play-circle');
        e.target.classList.add('fa-pause-circle');
        audioElement.src = songs[songIndex].filePath;
        updateSongInfo();
        audioElement.currentTime = 0;
        audioElement.play();
        gif.style.opacity = 1;
        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');
    });
});

// Update song list play buttons
const updateSongListButtons = () => {
    makeAllPlays();
    document.getElementById(songIndex).classList.remove('fa-play-circle');
    document.getElementById(songIndex).classList.add('fa-pause-circle');
};

// Next song
const playNext = () => {
    if(isShuffled) {
        songIndex = Math.floor(Math.random() * songs.length);
    } else {
        songIndex = songIndex >= songs.length - 1 ? 0 : songIndex + 1;
    }
    audioElement.src = songs[songIndex].filePath;
    updateSongInfo();
    updateSongListButtons();
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
    gif.style.opacity = 1;
};

// Previous song
const playPrevious = () => {
    songIndex = songIndex <= 0 ? songs.length - 1 : songIndex - 1;
    audioElement.src = songs[songIndex].filePath;
    updateSongInfo();
    updateSongListButtons();
    audioElement.currentTime = 0;
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
    gif.style.opacity = 1;
};

// Next/Previous buttons
document.getElementById('next').addEventListener('click', playNext);
document.getElementById('previous').addEventListener('click', playPrevious);

// Shuffle
document.getElementById('shuffle').addEventListener('click', () => {
    isShuffled = !isShuffled;
    document.getElementById('shuffle').classList.toggle('active');
});

// Repeat
document.getElementById('repeat').addEventListener('click', () => {
    isRepeated = !isRepeated;
    document.getElementById('repeat').classList.toggle('active');
});

// Autoplay checkbox
document.getElementById('autoplay').addEventListener('change', (e) => {
    isAutoplay = e.target.checked;
});

// Song ended
audioElement.addEventListener('ended', () => {
    if(isRepeated) {
        audioElement.currentTime = 0;
        audioElement.play();
    } else if(isAutoplay) {
        playNext();
    } else {
        makeAllPlays();
        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');
        gif.style.opacity = 0;
    }
});

// Playlist controls
document.getElementById('playAll').addEventListener('click', () => {
    songIndex = 0;
    audioElement.src = songs[songIndex].filePath;
    updateSongInfo();
    updateSongListButtons();
    audioElement.play();
    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');
    gif.style.opacity = 1;
});

document.getElementById('clearPlaylist').addEventListener('click', () => {
    audioElement.pause();
    audioElement.currentTime = 0;
    masterPlay.classList.remove('fa-pause-circle');
    masterPlay.classList.add('fa-play-circle');
    gif.style.opacity = 0;
    myProgressBar.value = 0;
    currentTime.innerText = '0:00';
});

// Initialize
updateSongInfo();