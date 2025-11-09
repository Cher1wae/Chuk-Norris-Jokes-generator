const jokeContainer = document.getElementById("jokeContainer");
const jokeText = document.getElementById("jokeText");
const icon = document.getElementById("icon");
const loader = document.getElementById("loader");
const createdTime = document.getElementById("createdAt");
const jokeBtn = document.getElementById("getJokeBtn");

async function fetchJoke() {

    try {

        loader.innerHTML = `<div class="loader"></div>
        <p class="loader-text">Fetching Joke...</p>`
        loader.style.display = "block";

        const url = "https://api.chucknorris.io/jokes/random";
        const response = await fetch(url);
        const data = await response.json();
        console.log(data);

        const joke = data.value;
        const img = data.icon_url;
        const dateCreated = new Date(data.created_at).toLocaleString();

        icon.src = img;
        jokeText.textContent = joke;
        createdAt.textContent = `Created at: ${dateCreated}`;


    } catch {
        jokeText.innerHTML = `<p class="error"> Failed to load joke...❌: ${error.message}</p>`;

    } finally {
        loader.style.display = "none";
        jokeBtn.innerHTML = `<p>Get Another Joke</p>`
    }
}

jokeBtn.addEventListener("click", fetchJoke);
