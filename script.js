let pordects = document.querySelector(".pordects");
let sideBar = document.querySelector(".sideBar");
let allPro = document.getElementById("allPro");
let heroTitle = document.getElementById("hero-title");
let heroprg = document.getElementById("hero-title");
let leftBtn = document.querySelector(".icon-left");
let rightBtn = document.querySelector(".icon-right");

let prodect = [
  {
    id: 1,
    img: "pexels-sound-on-3394666-removebg-preview.png",
    title: "Sport",
    price: "220",
    color: "black",
  },
  {
    id: 2,
    img: "pexels-cottonbro-3945667-removebg-preview.png",
    title: "Sport",
    price: "120",
    color: "white",
  },
  {
    id: 3,
    img: "istockphoto-860853774-1024x1024-removebg-preview.png",
    title: "Sport",
    price: "110",
    color: "black",
  },
  {
    id: 4,
    img: "istockphoto-1412240771-1024x1024-removebg-preview.png",
    title: "Sport",
    price: "130",
    color: "white",
  },
  {
    id: 5,
    img: "istockphoto-860853774-1024x1024-removebg-preview.png",
    title: "Sport",
    price: "150",
    color: "black",
  },
  {
    id: 6,
    img: "pexels-sound-on-3394666-removebg-preview.png",
    title: "Sport",
    price: "100",
    color: "white",
  },
];

let cart = []; // عشان السلة

// ================== عرض الكل ==================
function showItmes() {
  document.getElementById("allPro").classList.add("active");
  document.getElementById("black-btn").classList.remove("active");
  document.getElementById("white-btn").classList.remove("active");

  pordects.innerHTML = "";
  prodect.forEach((item) => {
    pordects.innerHTML += createCard(item);
  });
}
showItmes();

// ================== الأبيض ==================
function showWhite() {
  document.getElementById("white-btn").classList.add("active");
  document.getElementById("allPro").classList.remove("active");
  document.getElementById("black-btn").classList.remove("active");

  pordects.innerHTML = "";
  prodect.forEach((item) => {
    if (item.color === "white") {
      pordects.innerHTML += createCard(item);
    }
  });
}

// ================== الأسود ==================
function showBlack() {
  document.getElementById("black-btn").classList.add("active");
  document.getElementById("white-btn").classList.remove("active");
  document.getElementById("allPro").classList.remove("active");

  pordects.innerHTML = "";
  prodect.forEach((item) => {
    if (item.color === "black") {
      pordects.innerHTML += createCard(item);
    }
  });
}

// ================== قالب المنتج ==================
function createCard(item) {
  return `
    <div class="peodec ${item.id}">
      <img src=${item.img} alt="" />
      <div class="like">
        <h3>${item.title}</h3>
        <i class="fa-regular fa-heart"></i>
      </div>
      <div class="start">
        <i class="fa-regular fa-star"></i>
        <i class="fa-regular fa-star"></i>
        <i class="fa-regular fa-star"></i>
        <i class="fa-regular fa-star"></i>
        <p>commen</p>
      </div>
      <div class="price">
        <h6>${item.price}$</h6>
        <button onclick="addCard(${item.id})">Add To Cart</button>
      </div>
    </div>
  `;
}

// ================== إضافة للسلة ==================
function addCard(id) {
  let item = prodect.find((p) => p.id === id);
  if (!item) return;

  if (cart.some((p) => p.id === id)) {
    alert("المنتج موجود  في السلة!");
    return;
  }

  cart.push(item);

  document.getElementById("side-bar-open").innerHTML += `
    <div class="peodec-side" id="cart-${item.id}">
      <div class="side-bar-img">
        <img src="${item.img}" width="100px" alt="" />
        <h3>${item.title}</h3>
      </div>
      <div class="price-side">
        <h6>${item.price}$</h6>
        <button onclick="removeCard(${item.id})">Remove from Card</button>
      </div>
    </div>
  `;
}

// ================== حذف من السلة ==================
function removeCard(id) {
  cart = cart.filter((item) => item.id !== id);

  const el = document.getElementById("cart-" + id);
  if (el) el.remove();
}

// ================== سايد بار ==================
function showSideBar() {
  sideBar.classList.add("sideBorSrat");
}
function closeSideBar() {
  sideBar.classList.remove("sideBorSrat");
}

// ================================================
function openMenu() {
  document.getElementById("ul-list").classList.add("open-list");
}
let heroContainer = document.querySelector(".hero-container");
let currentHero = 0;

const hero = [
  {
    id: 1,
    img: "istockphoto-1246138278-1024x1024-removebg-preview.png",
    title: "SPECIAL -1<br />COLLECTION 2024",
    pragraf:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium quasi necessitatibus.",
  },
  {
    id: 2,
    img: "istockphoto-1412240771-1024x1024-removebg-preview.png",
    title: "SPECIAL -2<br />COLLECTION 2024",
    pragraf:
      "Nulla fugit maxime, architecto, tempora sapiente repellat inventore.",
  },
  {
    id: 3,
    img: "istockphoto-860853774-1024x1024-removebg-preview.png",
    title: "SPECIAL -3<br />COLLECTION 2024",
    pragraf:
      "Voluptatem cumque architecto tempora sapiente repellat inventore.",
  },
];




function renderHero(index) {
  let item = hero[index];
  heroContainer.innerHTML = `
            <div class="special">
            <div class="text-side">
              <h1 id="hreo-title">${item.title}</h1>
              <p id="hero">
                ${item.pragraf}
              </p>
              <button>Order now <i>a</i></button>
            </div>
            <div class="img-side">
              <img
                src=${item.img}
                alt=""
              />
            </div>
          </div>
  `;
}

// arrows
document.querySelector(".icon-right").addEventListener("click", () => {
  currentHero = (currentHero + 1) % hero.length;
  renderHero(currentHero);
});

document.querySelector(".icon-left").addEventListener("click", () => {
  currentHero = (currentHero - 1 + hero.length) % hero.length;
  renderHero(currentHero);
});

// first slide
renderHero(currentHero);
