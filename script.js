
const scenes = document.querySelectorAll(".scene");
let currentScene = 0;

function showNextScene() {
  scenes[currentScene].classList.remove("active");
  currentScene++;

  if (currentScene >= scenes.length) {
    currentScene = 0;
  }

  scenes[currentScene].classList.add("active");
}

setInterval(showNextScene, 5000);
