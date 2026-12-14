"use strict"

const url1 = "http://localhost:3000/encrypt";
const url2 = "http://localhost:3000/decrypt";

const getElement = (selector) => document.querySelector(selector);

document.addEventListener("DOMContentLoaded", () => {
    const h1 = getElement("#h1");
    const h2 = getElement("#h2");
    const p = getElement("#info");
    p.addEventListener("mouseover", async() => {
        const encrypt = {body: json.stringify(p)}
        fetch(url1, encrypt);
    })
    p.addEventListener("mouseover", async() => {
        const decrypt = {body: json.stringify(p)}
        fetch(url2, decrypt);
    })
    h1.addEventListener("mouseover", async() => {
        const encrypt = {body: json.stringify(h1)}
        fetch(url1, encrypt);
    })
    h1.addEventListener("mouseover", async() => {
        const decrypt = {body: json.stringify(h1)}
        fetch(url2, decrypt);
    })
    h2.addEventListener("mouseover", async() => {
        const encrypt = {body: json.stringify(h2)}
        fetch(url1, encrypt);
    })
    h2.addEventListener("mouseover", async() => {
        const decrypt = {body: json.stringify(h2)}
        fetch(url2, decrypt);
    })
})

