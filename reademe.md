# 🧠 Memory Card Game (Concentration)

This repository contains the source code for a classic web-based Memory Matching Game, developed as part of a technical assessment task. The goal is to match all pairs of cards by flipping them two at a time.

## ✨ Features

* *Card Flipping Logic:* Implements JavaScript logic to handle card flips and reveal the front face.
* *Matching Pairs:* Logic to check if two flipped cards match.
* *Shuffling:* A function to randomize card positions at the start of the game.
* *State Tracking:* Tracks the game state (e.g., which cards are flipped/matched).
* *Restart Functionality:* A button to reset the game board and reshuffle the cards.
* *Responsive Design:* Styled to work well on both desktop and mobile devices (using CSS media queries).

---

## 🛠 Tech Stack Used

The project is built using foundational web technologies as required by the task:

* *HTML5:* For the basic structure and layout of the game.
* *CSS3:* For styling, grid layout, and the 3D card-flip animation (transform: rotateY).
* *JavaScript (JsDom):* For all game logic, DOM manipulation, and handling user interactions.

---

## 🚀 How to Set Up & Run the Project

Follow these simple steps to get the game running locally on your computer:

1.  *Clone the Repository:*
    bash
    git clone [YOUR_GITHUB_REPO_URL_HERE]
    
2.  *Navigate to the Directory:*
    bash
    cd [repository-name]
    
3.  *Open the Game:*
    * Locate the **index.html** file in the cloned folder.
    * Right-click the file and select "Open with" -> your preferred web browser (Chrome, Firefox, etc.).

---

## 🕹 How to Play

The game is simple and intuitive:

1.  The game board displays all cards face down.
2.  *Click (Tap)* on any card to flip it and reveal the hidden icon/image.
3.  *Click (Tap)* on a second card.
4.  *If they match:* The cards will remain face up.
5.  *If they do not match:* The cards will automatically flip back down after a short delay (1.2 seconds), allowing you to try again.
6.  The objective is to find all matching pairs to clear the board.
7.  Use the *'Restart Game'* button to start a fresh game at any time.

---

## 🔗 Live Deployment

You can play the live version of the game here:

* [INSERT YOUR NETLIFY DEPLOYMENT URL HERE]