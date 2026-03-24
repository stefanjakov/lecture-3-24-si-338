var video = document.querySelector("#player1");

function play() {
  console.log("Play Video");
  video.play();
  volume_display.innerHTML = video.volume * 100 + "%"
}

function pause() {
  console.log("Pause Video");
  video.pause()
}
