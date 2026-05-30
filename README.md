# Pong Game 🎮

A classic Pong arcade game built with **React** and **Tailwind CSS**.

## Features

✅ **Player Control**: Use Arrow Keys (↑/↓) to move the left paddle
✅ **Computer AI**: The right paddle is controlled by an intelligent computer opponent
✅ **Bouncing Ball**: Physics-based ball movement with wall collisions
✅ **Collision Detection**: Accurate hit detection for paddles and walls
✅ **Scoreboard**: Real-time score tracking for both player and computer
✅ **Spin Mechanics**: Ball gains spin based on where it hits the paddle
✅ **Beautiful UI**: Clean dark theme using Tailwind CSS

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/VaishnaviKolhe09/pong-game.git
cd pong-game
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and go to `http://localhost:3000`

## How to Play

- **Move Paddle Up**: Press `↑` (Up Arrow)
- **Move Paddle Down**: Press `↓` (Down Arrow)
- The computer automatically controls the right paddle
- Score a point when the opponent misses the ball
- First to reach a target score wins!

## Game Mechanics

### Ball Physics
- Ball bounces off top and bottom walls
- Ball bounces off paddles with spin based on contact point
- Ball resets to center when it goes out of bounds

### AI Difficulty
- Computer opponent has realistic reaction time
- Slight imperfection makes it beatable but challenging

## Project Structure

```
pong-game/
├── src/
│   ├── components/
│   │   └── PongGame.tsx      # Main game component
│   ├── App.tsx               # App wrapper
│   ├── index.tsx             # React entry point
│   └── index.css             # Tailwind styles
├── public/
│   └── index.html            # HTML template
├── tailwind.config.js        # Tailwind configuration
├── postcss.config.js         # PostCSS configuration
├── tsconfig.json             # TypeScript configuration
└── package.json              # Dependencies and scripts
```

## Technologies Used

- **React** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **Canvas API** - Game rendering

## License

This project is open source and available under the MIT License.

## Author

VaishnaviKolhe09

Enjoy the game! 🎮