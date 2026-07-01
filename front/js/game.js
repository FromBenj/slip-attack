import axios from "axios";
import Mustache from "mustache";
import guessInputsRender from "./guess.js";

export function askNewQues() {
    const btn = document.getElementById("new-question-btn");
    if (!btn) return;

    btn.addEventListener("pointerup", () => setNewQues());
}


export function setNewQues(btnOpacity = true) {
    const question = document.getElementById("question");

    if (!question || typeof btnOpacity !== 'boolean') return;
    axios.get('/api/question/new')
        .then((res) => {
            const data = res.data;
            if (!data.question || !data.inputs || !data.templates || !data.lives) return;
            question.innerText = "";
            question.innerText = data.question.title;

            const difficulty = document.getElementById("difficulty");
            const guessContainer = document.getElementById("guess-inputs-container");
            const livesContainer = document.getElementById("lives-container");
            if (!difficulty || !guessContainer || !livesContainer) return;

            difficulty.innerText = data.question.difficulty ?? "";
            guessContainer.innerHTML = "";
            guessContainer.innerHTML = Mustache.render(data.templates.inputs, {
                inputs: data.inputs,
            });
            livesContainer.innerHTML = "";
            livesContainer.innerHTML = Mustache.render(data.templates.lives, {
                lives: data.lives
            })
            guessInputsRender(btnOpacity);

        })
        .catch((err) => console.log("Error when fetching a new question: ", err))
}
