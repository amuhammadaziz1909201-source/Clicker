let p = document.querySelector(".do");
let Score = document.querySelector(".coin");
let today1 = document.querySelector(".coin1");
let totalText = document.querySelector(".coin2");
let reset = document.querySelector(".reset");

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