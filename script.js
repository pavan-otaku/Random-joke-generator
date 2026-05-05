const btn = document.getElementById("btn");
const setupText = document.getElementById("setup");
const punchlineText = document.getElementById("punchline");

btn.addEventListener("click", getJoke);

async function getJoke() {
  try {
    btn.disabled = true;
    btn.innerText = "Loading...";

    // reset UI
    setupText.innerText = "Loading joke... ⏳";
    punchlineText.innerText = "";
    punchlineText.classList.add("hidden");

    const response = await fetch(
      "https://official-joke-api.appspot.com/random_joke"
    );

    const data = await response.json();

    // 🎭 show setup first
    setupText.innerText = data.setup;

    // ⏳ suspense pause
    await delay(1500);

    // 💥 reveal punchline
    punchlineText.innerText = data.punchline;
    punchlineText.classList.remove("hidden");

  } catch (error) {
    console.error(error);
    setupText.innerText = "Failed to load joke 😢";
  } finally {
    btn.disabled = false;
    btn.innerText = "Get Joke";
  }
}
function delay(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}
