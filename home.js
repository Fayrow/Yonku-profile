const el = document.getElementById('bigWindow');

document.addEventListener('mousemove', (e) => {
  const width = window.innerWidth;
  const height = window.innerHeight;
  
  const centerX = width / 2;
  const centerY = height / 2;
  
  const mouseX = (e.clientX - centerX) / centerX;
  const mouseY = (e.clientY - centerY) / centerY;
  
    
  const maxRotate = 8; 
  
  const rotateX = -mouseY * maxRotate; 
  const rotateY = mouseX * maxRotate;
  
  el.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  
    
  el.style.boxShadow = `${-rotateY * 1.5}px ${rotateX * 1.5}px 40px rgba(0,0,0,0.4)`;
});

  
document.addEventListener('mouseleave', () => {
  el.style.transform = 'rotateX(0deg) rotateY(0deg)';
  el.style.boxShadow = '0 15px 35px rgba(0,0,0,0.4)';
});



const playlist = [
  {
    title: "Dance",
    src: "audio/San.mp3",
    cover: "./img/3.jpg"
  },
  {
    title: "Parasite",
    src: "audio/Das.mp3",
    cover: "./img/2.jpg"
  },
  {
    title: "Do it again",
    src: "audio/Do.mp3",
    cover: "./img/1.jpg"
  }
];

let currentTrackIndex = 0;
const audio = new Audio(playlist[currentTrackIndex].src);
audio.volume = 0.5; 

  
const playBtn = document.getElementById('play-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const trackTitle = document.getElementById('track-title');
console.log(trackTitle);
const volumeSlider = document.getElementById('volume-slider');



  
function loadTrack(index) {
    currentTrackIndex = index;

    audio.src = playlist[currentTrackIndex].src;
    audio.load();   

    trackTitle.textContent = playlist[currentTrackIndex].title;
    cover.src = playlist[currentTrackIndex].cover;
}

const cover = document.getElementById("cover");

  
playBtn.addEventListener('click', () => {
  if (audio.paused) {
    audio.play()
     .then(() => {playBtn.innerHTML = '<img class="img_icon" src="./img/pause.png" alt="Pause">';})
      .catch(err => console.log("Автовоспроизведение заблокировано браузером. Нужен клик пользователя."));
  } else {
    audio.pause();
    playBtn.innerHTML = '<img class="img_icon" src="./img/play.png" alt="Play">';
  }
});

  
nextBtn.addEventListener("click", async () => {
    const nextIndex = (currentTrackIndex + 1) % playlist.length;

    loadTrack(nextIndex);

    await audio.play();

    playBtn.innerHTML = '<img class="img_icon" src="./img/pause.png">';
});

  
prevBtn.addEventListener('click', () => {
  let prevIndex = (currentTrackIndex - 1 + playlist.length) % playlist.length;
  loadTrack(prevIndex);
  audio.play();
  playBtn.innerHTML = '<img class="img_icon" src="./img/pause.png" alt="Pause">';
});



function updateSlider() {
    const value = (volumeSlider.value - volumeSlider.min) /
                  (volumeSlider.max - volumeSlider.min) * 100;

    volumeSlider.style.background = `
        linear-gradient(to right,
        white 0%,
        white ${value}%,
        #3a3a3a ${value}%,
        #3a3a3a 100%)
    `;
}

volumeSlider.addEventListener("input", (e) => {
    audio.volume = e.target.value;
    updateSlider();
});

updateSlider();

  
audio.addEventListener('ended', () => {
  nextBtn.click();
});

  
loadTrack(currentTrackIndex);




const progress = document.getElementById("progress");
const currentTime = document.getElementById("current-time");
const duration = document.getElementById("duration");
function formatTime(seconds) {
    if (isNaN(seconds)) return "0:00";

    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60);

    return `${min}:${sec.toString().padStart(2, "0")}`;
}

audio.addEventListener("timeupdate", () => {
    const value = (audio.currentTime / audio.duration) * 100 || 0;

    progress.value = value;

    currentTime.textContent = formatTime(audio.currentTime);
    duration.textContent = formatTime(audio.duration);

    updateProgressBar();
});

progress.addEventListener("input", () => {
    audio.currentTime = (progress.value / 100) * audio.duration;
});

audio.addEventListener("loadedmetadata", () => {
    duration.textContent = formatTime(audio.duration);
    updateProgressBar();
});

function updateProgressBar() {
    const value = (audio.currentTime / audio.duration) * 100 || 0;

    progress.style.background = `
        linear-gradient(to right,
        white 0%,
        white ${value}%,
        #3a3a3a ${value}%,
        #3a3a3a 100%)
    `;
}

document.body.classList.add("lock");

const intro = document.getElementById("intro-screen");

intro.addEventListener("click", () => {
      
    intro.style.opacity = "0";
    intro.style.pointerEvents = "none";

      
    setTimeout(() => {
        intro.remove();
        document.body.classList.remove("lock");
    }, 800);   
}, { once: true });


document.addEventListener("click", () => {
    if (audio.paused) {
        audio.play()
            .then(() => {
                playBtn.innerHTML = '<img class="img_icon" src="./img/pause.png" alt="Pause">';
            })
            .catch(console.error);
    }
}, { once: true });



const cursor = document.querySelector(".cursor");

let lastX = 0;
let lastY = 0;

document.addEventListener("mousemove", (e) => {

    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";

    const dx = Math.abs(e.clientX - lastX);
    const dy = Math.abs(e.clientY - lastY);

    if (dx + dy > 8) {

        createSpark(e.clientX, e.clientY);

        lastX = e.clientX;
        lastY = e.clientY;
    }

});

function createSpark(x, y){

    const spark = document.createElement("div");

    spark.className = "spark";

    spark.style.left = x + "px";
    spark.style.top = y + "px";

    spark.style.setProperty("--x", Math.random());
    spark.style.setProperty("--y", Math.random());

    document.body.appendChild(spark);

    setTimeout(() => {
        spark.remove();
    },700);

}