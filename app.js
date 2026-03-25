const tracks = [
  {
    title: "Neon Skyline",
    artist: "Astra Flow",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
    cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=700&q=80"
  },
  {
    title: "Ocean Drift",
    artist: "Luna Circuit",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
    cover: "https://images.unsplash.com/photo-1461784121038-f088ca1e7714?auto=format&fit=crop&w=700&q=80"
  },
  {
    title: "Midnight Pulse",
    artist: "Vortex Avenue",
    src: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3",
    cover: "https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?auto=format&fit=crop&w=700&q=80"
  }
];

const audio = document.getElementById("audio");
const trackList = document.getElementById("trackList");
const coverImage = document.getElementById("coverImage");
const trackTitle = document.getElementById("trackTitle");
const trackArtist = document.getElementById("trackArtist");
const currentTimeEl = document.getElementById("currentTime");
const totalTimeEl = document.getElementById("totalTime");
const seekBar = document.getElementById("seekBar");
const volumeBar = document.getElementById("volumeBar");
const playBtn = document.getElementById("playBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");

let currentTrackIndex = 0;
let isPlaying = false;

function formatTime(seconds) {
  if (!Number.isFinite(seconds)) {
    return "0:00";
  }
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60).toString().padStart(2, "0");
  return `${mins}:${secs}`;
}

function renderTrackButtons() {
  trackList.innerHTML = "";
  tracks.forEach((track, index) => {
    const li = document.createElement("li");
    const button = document.createElement("button");
    button.textContent = `${track.title} - ${track.artist}`;
    button.classList.toggle("active", index === currentTrackIndex);
    button.addEventListener("click", () => {
      loadTrack(index);
      playTrack();
    });
    li.appendChild(button);
    trackList.appendChild(li);
  });
}

function loadTrack(index) {
  currentTrackIndex = index;
  const track = tracks[index];
  audio.src = track.src;
  coverImage.src = track.cover;
  trackTitle.textContent = track.title;
  trackArtist.textContent = track.artist;
  seekBar.value = 0;
  currentTimeEl.textContent = "0:00";
  totalTimeEl.textContent = "0:00";
  renderTrackButtons();
}

function playTrack() {
  audio.play();
  isPlaying = true;
  playBtn.textContent = "⏸";
}

function pauseTrack() {
  audio.pause();
  isPlaying = false;
  playBtn.textContent = "▶";
}

function togglePlayback() {
  if (isPlaying) {
    pauseTrack();
    return;
  }
  playTrack();
}

function nextTrack() {
  const nextIndex = (currentTrackIndex + 1) % tracks.length;
  loadTrack(nextIndex);
  playTrack();
}

function previousTrack() {
  const prevIndex = (currentTrackIndex - 1 + tracks.length) % tracks.length;
  loadTrack(prevIndex);
  playTrack();
}

playBtn.addEventListener("click", togglePlayback);
nextBtn.addEventListener("click", nextTrack);
prevBtn.addEventListener("click", previousTrack);

audio.addEventListener("loadedmetadata", () => {
  totalTimeEl.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) {
    return;
  }
  seekBar.value = (audio.currentTime / audio.duration) * 100;
  currentTimeEl.textContent = formatTime(audio.currentTime);
});

seekBar.addEventListener("input", () => {
  if (!audio.duration) {
    return;
  }
  audio.currentTime = (seekBar.value / 100) * audio.duration;
});

volumeBar.addEventListener("input", () => {
  audio.volume = Number(volumeBar.value);
});

audio.addEventListener("ended", nextTrack);

audio.volume = Number(volumeBar.value);
loadTrack(0);
