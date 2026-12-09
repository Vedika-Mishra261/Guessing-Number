# Number Guessing Game

A simple, interactive number guessing game built with HTML5, CSS3, and Vanilla JavaScript.

## Overview

The computer randomly selects a secret number between 1 and 100. Enter your guess, get instant feedback, and try to find the number in as few attempts as possible.

## Features

- Random number generation between 1 and 100
- Input validation for empty, non-numeric, decimal, and out-of-range values
- Higher/lower feedback after each guess
- Attempt counter
- Play Again button to reset the game
- Responsive, modern interface

## Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript

## Project Structure

```text
NumberGuessingGame/
├── index.html
├── style.css
├── script.js
└── README.md
```

## How to Run Locally

1. Download or clone this repository.
2. Open the project folder.
3. Open `index.html` in your web browser.

## How to Play

1. Read the instructions on the screen.
2. Enter a number between 1 and 100.
3. Click **Guess** (or press Enter).
4. Use the feedback to adjust your next guess:
   - **Too High! Try a Lower Number**
   - **Too Low! Try a Higher Number**
5. When you guess correctly, the game shows a success message and your total attempts.
6. Click **Play Again** to start a new round.

## Deploying to GitHub Pages

1. Push the project to a GitHub repository.
2. In the repository, go to **Settings** > **Pages**.
3. Under **Build and deployment**, select **Deploy from a branch**.
4. Choose the `main` branch and the `/ (root)` folder.
5. Save and wait for GitHub Pages to publish your site.
