"use strict";
import { JokeMachine } from "./jokeModule.js";

const getElement = (selector) => document.querySelector(selector);

document.addEventListener("DOMContentLoaded", () => {
    const next = getElement("#Next");
    const question = getElement("#question");
    const answer = getElement("#answer");
    const jokeMachine = new JokeMachine();
    next.addEventListener("click", () => {
        const joke = jokeMachine.getNextJoke();
        question.textContent = joke.Q;
        answer.textContent = joke.A;
    })
});