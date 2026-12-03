# ✊ ✋ ✌️ Rock Paper Scissors

A fun, responsive browser game of Rock Paper Scissors where you play against the computer. Built with plain HTML, CSS, and JavaScript, with no frameworks or libraries needed.

## 🎮 Features

- **Play against the computer**: the opponent picks randomly every round
- **Live score tracking**: your score and the opponent's score update after each round
- **Visual feedback**: both choices are displayed side by side as hand illustrations
- **Reset button**: clear the scores and start a fresh game anytime
- **Responsive layout**: works on desktop, tablet, and mobile screens

## 🕹️ How to Play

1. Click **Rock**, **Paper**, or **Scissors** at the bottom of the screen.
2. The computer instantly makes its own random choice.
3. Both choices appear on screen and the scores update.
4. Press **Reset** to start over.

### Rules

| Your Choice | Beats    |
|-------------|----------|
| Rock        | Scissors |
| Paper       | Rock     |
| Scissors    | Paper    |

> In the case of a tie, both players receive a point.

## 🛠️ Built With

- **HTML5**: page structure
- **CSS3**: styling, flexbox/grid layout, and media queries for responsiveness
- **JavaScript (ES6)**: game logic and DOM manipulation

## 📁 Project Structure

```
rock-paper-scissors/
├── index.html      # Page markup
├── style.css       # Styling and responsive layout
├── script.js       # Game logic
├── Title.png       # Game logo
├── Rock.png        # Rock hand image
├── Paper.png       # Paper hand image
└── Scissor.png     # Scissors hand image
```

## 🚀 Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/rock-paper-scissors.git
   ```
2. Open the project folder:
   ```bash
   cd rock-paper-scissors
   ```
3. Open `index.html` in your browser. That's it, no installation or build step required.

## 📸 Screenshot

*Add a screenshot of the game here, e.g.:*
`![Game Screenshot](screenshot.png)`

## 💡 Possible Future Improvements

- Add win/lose/draw messages after each round
- Add a "first to X points" match mode
- Add sound effects and animations
- Save the high score using `localStorage`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Made with ❤️ using HTML, CSS, and JavaScript.
