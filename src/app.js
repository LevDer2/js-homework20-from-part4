// ! ELEMENTS!
const formEl = document.querySelector(".search-form");
const listEl = document.querySelector(".gallery");
const btnLoadEl = document.querySelector(".btn-load");

// ! Data for our server
const API_KEY = "53447549-63e4f657a81894568835d01b5";
const PER_PAGE = 12;
let page = 1;
let searchText = "";

// ! Our server
async function getImageApi() {
  try {
    const url = ` https://pixabay.com/api/?image_type=photo&orientation=horizontal&q=${searchText}&page=${page}&per_page=${PER_PAGE}&key=${API_KEY}`;
    const res = await fetch(url);
    const data = await res.json();
    return data.hits;
  } catch (error) {
    console.log(error);
  }
}
// ! Render our photos
async function showImages(img) {
  try {
    const card = img
      .map(({ webformatURL, likes, views, comments, downloads }) => {
        return `<li class="gelery_items">
    <div class="photo-card">
  <img src="${webformatURL}" alt="${comments}" />

  <div class="stats">
    <p class="stats-item">
      <i class="material-icons">thumb_up</i>
   ${likes}
    </p>

    <p class="stats-item">
      <i class="material-icons">visibility</i>
      ${views}
    </p>

    <p class="stats-item">
      <i class="material-icons">comment</i>
     ${comments}
    </p>

    <p class="stats-item">
      <i class="material-icons">cloud_download</i>
      ${downloads}
    </p>
  </div>
</div>
</li>`;
      })
      .join("");
    listEl.insertAdjacentHTML("beforeend", card);
  } catch (error) {
    console.log(error);
  }
}


async function load(isItem) {
  try {
      if (isItem) {
          listEl.innerHTML = ""
          page = 1
    }
    // ! Рендеремо наступні картинки
    const images = await getImageApi();
    console.log(images);
      showImages(images);
      if (images.length === PER_PAGE) {
          page += 1;
          btnLoadEl.style.display = "flex"
      }

  } catch (error) {
    console.log(error);
  }
}
// ! Шукати фото
formEl.addEventListener("submit", async (evt) => {
  evt.preventDefault();
  const text = evt.currentTarget.elements.query.value.trim();
  searchText = text;
  await load(true);
});

// ! Завантажити ще фото
// btnLoadEl.addEventListener("click", async () => {
//     await load(false)
// })

const sentinelEl = document.createElement("div");
sentinelEl.classList.add("sentinel");
listEl.after(sentinelEl);

let isLoading = false;

const observer = new IntersectionObserver(
  async ([entry]) => {
    if (!entry.isIntersecting) return;
    if (isLoading) return;

    isLoading = true;
    try {
      await load(false);
    } finally {
      isLoading = false;
    }
  },
  {
    root: null,
    rootMargin: "300px",
    threshold: 0,
  }
);

observer.observe(sentinelEl);


// btnLoadEl.style.display = "none";
