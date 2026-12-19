"use strict";

let stickers = ["KreekCraft", "Darren Watkins Jr.", "Joe  Bartolozzi", "Mateo O.algo", "Keys", "CaseOh"];
let counter = 0;
let table = document.getElementById("album");  
let btn = document.getElementById("draw-btn");  
let rarity = ["Common", "Uncommon", "Rare", "Epic", "Legendary!", "Mythic!!"];

console.log(stickers[0]);      

function drawSticker() {
    let index = Math.floor(Math.random() * stickers.length);
    return stickers[index];
}

function drawRarity(){
    let roll = Math.random();
    if (roll < 0.001) return "Mythic!!";
    if (roll < 0.01) return "Legendary!";
    if (roll < 0.1) return "Epic";
    if (roll < 0.2) return "Rare";
    if (roll < 0.4) return "Uncommon";
    return "Common";
}


function addToAlbum(){
    let sticker = drawSticker();
    let rar = drawRarity();
    counter = counter + 1;
    let row = table.insertRow();

    row.insertCell().textContent = counter;
    row.insertCell().textContent = sticker;
    row.insertCell().textContent = rar;
    row.classList.add(rarity);
}

btn.addEventListener("click", addToAlbum);