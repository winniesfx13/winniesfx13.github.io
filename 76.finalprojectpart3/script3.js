// PART 1
const videoPart1 = [
    { src: "videos/video01.mp4", caption: "Just talk with me" },
    { src: "videos/video02.mp4", caption: "Just talk with me" },
    { src: "videos/video03.mp4", caption: "What if I don't?" },
    { src: "videos/video04.mp4", caption: "What if I don't?" },
    { src: "videos/video05.mp4", caption: "Who's under my roof again?" },
    { src: "videos/video06.mp4", caption: "Out of disrespect..." }
];

// PART 2
const videoPart2 = [
    { src: "videos/video07.mp4", caption: "Checking in" },
    { src: "videos/video08.mp4", caption: "Oh hell nooooo" },
    { src: "videos/video09.mp4", caption: "Let's give you some..." },
    { src: "videos/video10.mp4", caption: "The ADULT in the room." },
    { src: "videos/video11.mp4", caption: "Accept or accept" },
    { src: "videos/video12.mp4", caption: "ACCEPTED" }
];

// PART 3
const videoPart3 = [
    { src: "videos/video13.mp4", caption: "Patiently waiting for your chance" },
    { src: "videos/video14.mp4", caption: "Don't let the lights get too bright" },
    { src: "videos/video15.mp4", caption: "Are the lights still too bright?" },
    { src: "videos/video16.mp4", caption: "Folding under the lights" },
    { src: "videos/video17.mp4", caption: "You weren't ready for this" }
];

// PART 4
const videoPart4 = [
    { src: "videos/video18.mp4", caption: "I'm smart too" },
    { src: "videos/video19.mp4", caption: "Plan A is unraveling" },
    { src: "videos/video20.mp4", caption: "My ears work better than you think" },
    { src: "videos/video21.mp4", caption: "You can't hear from afar..." },
    { src: "videos/video22.mp4", caption: "Make sure she's out of sight" },
    { src: "videos/video23.mp4", caption: "Coast is clear, time to initiate the PLAN" },
	{ src: "videos/video24.mp4", caption: "PLANNING" },
	{ src: "videos/video25.mp4", caption: "STILL PLANNING but is the moment too big again?" },
	{ src: "videos/video26.mp4", caption: "&%$@#!&!^@%!" }
];

const musicTracks = [
"sounds/song1.mp3",
"sounds/song2.mp3",
"sounds/song3.mp3"
];

// SELECT HTML ELEMENTS
const titleOverlay = document.getElementById("titleOverlay");
const player = document.getElementById("player");
const titleText = document.getElementById("titleText");
const bgMusic = document.getElementById ("bgMusic");
const replayBtn = document.getElementById("replayBtn");

// RANDOM PICKER
function picker(array) {
    const randomIndex = Math.floor(Math.random() * array.length);
    console.log("Random video:", array[randomIndex]);
    return array[randomIndex];
}

// PLAYLIST VARIABLES
let playlist = [];
let currentIndex = 0;

// CLICK TO BEGIN
titleOverlay.addEventListener("click", buildVideo);
replayBtn.addEventListener("click", buildVideo);

// BUILD RANDOM PLAYLIST
function buildVideo() {
	
	if (bgMusic) {
	  bgMusic.src = picker(musicTracks); // random music pick
	  bgMusic.currentTime = 0;
	  bgMusic.volume = 1;
	  bgMusic.play().catch(err => {
		  console.warn("Music play interrupted:", err);
	  });
	}

    // Remove cover image but keep caption visible
    titleOverlay.classList.add("playing");
    player.classList.add("fullscreen");
	replayBtn.style.display = "none";

    // Select four videos
    playlist = [
        picker(videoPart1),
        picker(videoPart2),
        picker(videoPart3),
        picker(videoPart4)
    ];

    currentIndex = 0;

    playCurrent();
}

// PLAY VIDEO AND UPDATE CAPTION
function playCurrent() {

    const current = playlist[currentIndex];

    // Display caption
    titleText.textContent = current.caption;

    // Load and play video
    player.src = current.src;
    player.load();

    player.play().catch(function(err) {
        console.warn("Video playback error:", err);
    });
}

function fadeOutMusic() {
	if (!bgMusic) return;

	const fadeDuration = 3000; // total fade time in ms
	const steps = 30; // number of volume steps
	const stepTime = fadeDuration / steps;
	const volumeStep = bgMusic.volume / steps;
	
	const fadeInterval = setInterval(() => {
		// Reduce volume but never go below 0
		bgMusic.volume = Math.max(0, bgMusic.volume - volumeStep);

		if (bgMusic.volume <= 0.01) {
		  bgMusic.volume = 0;
		  bgMusic.pause();
		  clearInterval(fadeInterval);
		}
	}, stepTime);
}

// ADVANCE WHEN VIDEO ENDS
player.addEventListener("ended", function() {

    currentIndex++;

    if (currentIndex < playlist.length) {
        playCurrent();
    } else {
        console.log("All four parts finished.");
		fadeOutMusic();
		replayBtn.style.display = "block";
    }
});
