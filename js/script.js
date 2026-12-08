const buttons = document.querySelectorAll(".drum-pad");
const audios = document.querySelectorAll(".clip");
const display = document.getElementById("display");

function playAudio(audio, name){
  audio.currentTime = 0;
  audio.play();
  display.innerText = audio.id;
}

for (let i = 0; i < buttons.length; i++) {
  buttons[i].addEventListener("click", () => {
    playAudio(audios[i])
  });
}