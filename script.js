let songs = [
  {
    title: "Song 1 - NCS",
    artist: "Artist 1",
    file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://i.scdn.co/image/ab67616d0000b273b0dba3f57e8ea02c4b4c915b",
    duration: "5:30"
  },
  {
    title: "Song 2 - NCS",
    artist: "Artist 2",
    file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://i.scdn.co/image/ab67616d0000b2730e7c2f879e27fa9982f9b52a",
    duration: "4:20"
  },
  {
    title: "Song 3 - NCS",
    artist: "Artist 3",
    file: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://i.scdn.co/image/ab67616d0000b2731a22c1e7864c35adf678b6f8",
    duration: "6:10"
  }
];

let audio = new Audio();
let currentSong = 0;
let isPlaying = false;

const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("title");
const cover = document.getElementById("cover");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const songList = document.getElementById("songList");

// Load songs into table
songs.forEach((song, i) => {
  let row = document.createElement("tr");
  row.innerHTML = `
    <td>${i + 1}</td>
    <td>${song.title}</td>
    <td>${song.artist}</td>
    <td>${song.duration}</td>
  `;
  row.addEventListener("click", () => {
    loadSong(i);
    playSong();
  });
  songList.appendChild(row);
});

function loadSong(index) {
  currentSong = index;
  audio.src = songs[index].file;
  title.textContent = songs[index].title;
  artist.textContent = songs[index].artist;
  cover.src = songs[index].cover;
}

function playSong() {
  audio.play();
  isPlaying = true;
  playBtn.textContent = "⏸️";
}

function pauseSong() {
  audio.pause();
  isPlaying = false;
  playBtn.textContent = "▶️";
}

playBtn.addEventListener("click", () => {
  if (isPlaying) pauseSong();
  else playSong();
});

prevBtn.addEventListener("click", () => {
  currentSong = (currentSong - 1 + songs.length) % songs.length;
  loadSong(currentSong);
  playSong();
});

nextBtn.addEventListener("click", () => {
  currentSong = (currentSong + 1) % songs.length;
  loadSong(currentSong);
  playSong();
});

audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100;
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

audio.addEventListener("ended", () => {
  nextBtn.click();
});

// Load first song
loadSong(currentSong);
