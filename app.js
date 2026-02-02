
const BASE_URL = "https://api.giphy.com/v1/gifs/search";

const form = document.querySelector("#search-form");
const input = document.querySelector("#search-term");
const gifArea = document.querySelector("#gif-area");
const removeBtn = document.querySelector("#remove-btn");

function appendGif(gifUrl) {
  const img = document.createElement("img");
  img.src = gifUrl;
  img.alt = "GIPHY GIF";
  img.style.width = "250px";
  img.style.margin = "8px";
  gifArea.appendChild(img);
}

form.addEventListener("submit", async function (evt) {
  evt.preventDefault();

  const searchTerm = input.value.trim();
  if (!searchTerm) return;

  try {
    const res = await axios.get(BASE_URL, {
      params: { q: searchTerm, api_key: API_KEY },
    });

    console.log("GIPHY response data:", res.data);

    const results = res.data.data;
    if (results.length === 0) return;

    const randomIdx = Math.floor(Math.random() * results.length);
    const gif = results[randomIdx];
    const gifUrl = gif.images.fixed_height.url;

    appendGif(gifUrl);
  } catch (err) {
    console.error("Error fetching from GIPHY:", err);
  }

  input.value = "";
});

removeBtn.addEventListener("click", function () {
  gifArea.innerHTML = "";
});
