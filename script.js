let p = document.querySelector(".do");
let Score = document.querySelector(".coin");
let today1 = document.querySelector(".coin1");
let totalText = document.querySelector(".coin2");
let reset = document.querySelector(".reset");
let mode = document.querySelector(".mode")

let coin = 0;
let today = 0;

let total = Number(localStorage.getItem("total")) || 0;

Score.textContent = coin;
today1.textContent = today;
totalText.textContent = total;

p.addEventListener("click", () => {

    p.style.boxShadow = "0 0 40px #DBB744";
     setTimeout(() => {
        p.style.boxShadow = "none";
    }, 250);

    coin++;
    today++;
    total++;

    Score.textContent = coin;
    today1.textContent = today;
    totalText.textContent = total;

    localStorage.setItem("total", total);
});

reset.addEventListener("click", () => {
    today=0
    coin = 0;

    Score.textContent = coin;
    today1.textContent = today;
});


if (document.body.classList.contains("dark")) {
    mode.innerHTML = '<i class="fa-solid fa-sun"></i> LIGHT MODE';
} else {
    mode.innerHTML = '<i class="fa-solid fa-moon"></i> DARK MODE';
}


mode.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        mode.innerHTML = '<i class="fa-solid fa-sun"></i> LIGHT MODE';
    } else {
        mode.innerHTML = '<i class="fa-solid fa-moon"></i> DARK MODE';
    }
});