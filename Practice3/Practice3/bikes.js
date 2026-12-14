"use strict";

const getElement = selector => document.querySelector(selector);

document.addEventListener("DOMContentLoaded", () => {
    const form = getElement("form");
    form.noValidate = true;
    
    form.addEventListener("submit", evt => {
      
    });

});