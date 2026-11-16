const display = document.getElementById("display");
const drumPads = document.querySelectorAll(".drum-pad");

const triggerPad = (pad) => {
  const audio = pad.querySelector(".clip");
  if (!audio) return;

  audio.currentTime = 0;
  audio.play();

  display.innerText = pad.id.replace(/-/g, " ");

  pad.classList.add("active");
  setTimeout(() => {
    pad.classList.remove("active");
  }, 120);
};

drumPads.forEach((pad) => {
  pad.addEventListener("click", () => {
    triggerPad(pad);
  });
});

document.addEventListener("keydown", (event) => {
  const key = event.key.toUpperCase();
  const audio = document.getElementById(key);

  if (audio && audio.classList.contains("clip")) {
    const parentPad = audio.parentElement;
    triggerPad(parentPad);
  }
});