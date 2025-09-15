//  div info 
const info = document.createElement("div");
info.style.height = "300px";
info.style.width = "200px";
info.style.margin = "16px auto";
info.style.border = "3px solid grey";
info.style.padding = "16px 12px 24px 12px";

//  cardMeteo
const cardMeteo = document.querySelector(".cardMeteo");

// carte avant bouton
const btn = cardMeteo.querySelector("button");
cardMeteo.insertBefore(info, btn);

// texte
function addInfo(texte) {
    info.innerHTML += `<p>${texte}</p>`;
}

//  bouton
function bouton() {
    btn.classList.add("button__cardMeteo");
}


btn.addEventListener("mousedown", () => {
    btn.style.backgroundColor = "orange";
});

window.addEventListener("mouseup", () => {
    btn.style.backgroundColor = "";
});

// API météo
btn.addEventListener("click", () => {
    fetch("https://prevision-meteo.ch/services/json/toulouse")
        .then(response => response.json())
        .then(data => {
            const condition = data.current_condition.condition;
            const tempNow = data.current_condition.tmp;
            const tMax = data.fcst_day_0.tmax;
            const tMin = data.fcst_day_0.tmin;

            info.innerHTML = "";
            addInfo(`La condition actuelle : ${condition}`);
            addInfo(`La température actuelle : ${tempNow}°C`);
            addInfo(`La température maximum : ${tMax}°C`);
            addInfo(`La température minimum : ${tMin}°C`);

            bouton();
        })
        .catch(error => console.error("Erreur API météo :", error));
});
