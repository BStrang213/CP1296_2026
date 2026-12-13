"use strict"

export class JokeMachine {
    getNextJoke() {
        const jokeList = [{"id" : 1, Q : "Why can't a nose be 12 inches long?", A : "Because then it would be a foot."},
            {"id" : 2, Q : "What do you call a bear with no teeth?", A : "A gummy bear."},
            {"id" : 3, Q : "How do trees get on the internet?", A : "They log in."}
        ]
        const randomNumber = Math.floor(Math.random() * jokeList.length);
        return jokeList[randomNumber];
    }
}