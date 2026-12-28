# Quizzy — JavaScript Quiz App

A responsive, interactive quiz app built with HTML, CSS and vanilla JavaScript. It tracks the player's score, shows live progress, gives answer feedback and saves the best score in browser `localStorage`.

## Features

- Eight multiple-choice questions.
- Immediate correct/incorrect feedback with explanations.
- Live score and question progress.
- Final score screen with a best-score record.
- Best score persists in `localStorage`.
- Restart button to play again.
- Responsive layout for mobile and desktop.
- No frameworks or build tools required.

## Run locally

1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html` in a modern web browser.

You can also use the VS Code **Live Server** extension and choose **Open with Live Server**.

## Technologies

- HTML5
- CSS3
- JavaScript (ES6)
- Browser `localStorage`

## How it works

The quiz questions are stored in an array of objects in `script.js`. A single `state` object keeps track of the current question, score, selected answer, answer status and best score. The app updates the interface after each answer. At the end, it compares the score with the saved best score and stores a new record in `localStorage` when appropriate.

## Author

Kisna Gopal Singh
