import express from "express";
import cors from "cors";


const app = express();

app.use(cors());
app.use(express.json()); // set up API routes

app.post("/encrypt", (request, response) => { 
    let text = request.body;
    let original = text.original;
    let shifted = caesar(original, 5)
    response.json({encrytped: shifted}) 
});

app.post("/decrypt", (request, response) => { 
    let text = request.body;
    let original = text.encrytped;
    let shifted = caesar(original, -5)
    response.json({encrytped: shifted}) 
});

app.listen(3000, () => {
    console.log("API running on port 3000.") 
});

function caesar(text, shift) {
    let result = "";
    for (let char of text) {
        
        if (char >= 'A' && char <= 'Z') {
            const code = char.charCodeAt(0) - 65;
            const shifted = (code + shift + 26) % 26;
            result += String.fromCharCode(shifted + 65);
        }
        
        else if (char >= 'a' && char <= 'z') {
            const code = char.charCodeAt(0) - 97;
            const shifted = (code + shift + 26) % 26;
            result += String.fromCharCode(shifted + 97);
        }
       
        else {
            result += char;
        }
    }
    return result;
}