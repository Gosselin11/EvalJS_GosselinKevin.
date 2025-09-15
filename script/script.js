const usersHuman = [{
    type: "humain",
    name: "John Doe",
    email: "j.smith@gmail.com",
    age: 25,
    avatar: './img/john.png',
    icon: './img/john_icon.png',
    latitude: 43.604429,
    longitude: 1.443812
},
{
    type: "humain",
    name: "Jane Smith",
    email: "ja.doe@sfr.fr",
    age: 5,
    avatar: './img/jane.png',
    icon: './img/jane_icon.png',
    latitude: 43.60792,
    longitude: 1.44133
},
{
    type: "humain",
    name: "Le Vénérable",
    email: "levy@gmail.com",
    age: 500,
    avatar: './img/venerable.png',
    icon: './img/venerable_icon.png',
    latitude: 43.60053,
    longitude: 1.44590
}
];

const usersPet = [{
    type: "animal de compagnie",
    espece: "chien",
    name: "Rox",
    age: 7,
    propriétaire: "John Doe",
    avatar: './img/chien.png',
    icon: './img/chien_icon.png',
    latitude: 43.60377,
    longitude: 1.43583
},
{
    type: "animal de compagnie",
    espece: "renard",
    name: "Roukie",
    age: 300,
    propriétaire: "Le Vénérable",
    avatar: './img/renard.jpg',
    icon: './img/renard_icon.png',
    latitude: 43.59602,
    longitude: 1.43692
}
];

const usersXeno = [{
    type: "Xeno",
    espece: "Krogan",
    name: "Wrex",
    menace: "Rouge",
    age: 45,
    avatar: './img/wrex.png',
    icon: './img/wrex_icon.png',
    latitude: 43.59555,
    longitude: 1.45257
},
{
    type: "Xeno",
    espece: "Turien",
    name: "Garrus",
    menace: "Vert",
    age: 35,
    avatar: './img/garrus.png',
    icon: './img/garrus_icon.png',
    latitude: 43.61108,
    longitude: 1.45539
},
{
    type: "Xeno",
    espece: "Asari",
    name: "Liara",
    menace: "ULTRA Rouge",
    age: 25,
    avatar: './img/liara.png',
    icon: './img/liara_icon.png',
    latitude: 43.61183,
    longitude: 1.43222
}
];

// Fusion des tableaux 
const tabData = [];
tabData.push(usersHuman, usersPet, usersXeno);

//  création de cartes Humain
function cardHuman(user) {
    const article = document.createElement("article");
    const h2 = document.createElement("h2");
    h2.textContent = user.name;

    const img = document.createElement("img");
    img.src = user.avatar;
    img.alt = "Portrait de : " + user.name;

    const p = document.createElement("p");
    p.textContent = `${user.age} ans - ${user.email}`;

    article.append(h2, img, p);
    article.classList.add("card");
    return article;
}

//  création de cartes Pet
function cardPet(user) {
    const article = document.createElement("article");
    const h2 = document.createElement("h2");
    h2.textContent = user.name;

    const img = document.createElement("img");
    img.src = user.avatar;
    img.alt = "Portrait de : " + user.name;

    const p = document.createElement("p");
    p.textContent = `${user.age} ans - ${user.espece} - Propriétaire : ${user.propriétaire}`;

    article.append(h2, img, p);
    article.classList.add("card");
    return article;
}

//  création de cartes Xeno
function cardXeno(user) {
    const article = document.createElement("article");
    const h2 = document.createElement("h2");
    h2.textContent = user.name;

    const img = document.createElement("img");
    img.src = user.avatar;
    img.alt = "Portrait de : " + user.name;

    const p = document.createElement("p");
    p.textContent = `${user.age} ans - ${user.espece} - Menace : ${user.menace}`;

    article.append(h2, img, p);
    article.classList.add("card");
    return article;
}

// profil
function profil(tab) {
    const cardList = [];

    tab.forEach(user => {
        if (user.type === "humain") {
            cardList.push(cardHuman(user));
        } else if (user.type === "animal de compagnie") {
            cardList.push(cardPet(user));
        } else if (user.type.toLowerCase() === "xeno") {
            cardList.push(cardXeno(user));
        } else {
            console.error("Type de Profil non Existant");
        }
    });

    return cardList;
}


function profilAll(bigTab) {
    const profils = document.querySelector(".profils");

    bigTab.forEach(subTab => {
        const list = profil(subTab);
        list.forEach(card => profils.appendChild(card));
    });
}

//  affichage
profilAll(tabData);

// Leaflet 
// Carte
const map = L.map("map").setView([43.604429, 1.443812], 14);

// Tuiles 
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

//  Marker
function markerProfil(user) {
    const ICON = L.icon({
        iconUrl: user.icon,
        iconSize: [50, 83],
        iconAnchor: [25, 83]
    });

    const marker = L.marker([user.latitude, user.longitude], { icon: ICON });
    marker.addTo(map);
}

// Appel sur chaque profil
tabData.forEach(subTab => {
    subTab.forEach(user => markerProfil(user));
});

