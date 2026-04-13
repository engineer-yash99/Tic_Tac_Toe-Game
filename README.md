# 🎮 Interactive Tic Tac Toe Game

A modern, feature-rich Tic Tac Toe game built with React, featuring beautiful animations, sound effects, and an enhanced user experience.

![Tic Tac Toe Game](https://img.shields.io/badge/React-18.2.0-blue) ![Status](https://img.shields.io/badge/Status-Complete-green)

## ✨ Features

- **🎯 Interactive Gameplay**: Classic Tic Tac Toe with smooth animations
- **👥 Player Customization**: Set custom names for both players
- **📊 Score Tracking**: Keep track of wins, losses, and draws
- **🎵 Sound Effects**: Audio feedback for moves, wins, and draws
- **🎊 Victory Celebrations**: Animated celebrations for winners
- **📱 Responsive Design**: Works perfectly on desktop and mobile devices
- **🎨 Beautiful UI**: Modern gradient backgrounds, smooth transitions, and hover effects
- **🏆 Winning Highlights**: Winning squares are highlighted with pulsing animation
- **📝 Move History**: Track the sequence of moves in each game
- **🔄 Game Controls**: New Game and Reset Scores functionality

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd tic-tac-toe
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Building for Production

```bash
npm run build
```

This will create an optimized production build in the `build` folder.

## 🎮 How to Play

1. **Set Player Names**: Enter custom names for Player X and Player O (optional)
2. **Make Moves**: Click on empty squares to place your X or O
3. **Win Condition**: Get three of your symbols in a row (horizontal, vertical, or diagonal)
4. **Track Scores**: The game keeps track of wins and draws
5. **New Game**: Click "New Game" to start a fresh round
6. **Reset Scores**: Click "Reset Scores" to clear all statistics

## 🛠️ Technical Details

### Built With

- **React 18** - Modern React with hooks
- **CSS3** - Custom styling with gradients, animations, and responsive design
- **Web Audio API** - Sound effects for enhanced user experience
- **Create React App** - Development and build tooling

### Key Components

- **State Management**: React hooks for game state, scores, and player data
- **Winning Logic**: Algorithm to detect winning combinations
- **Audio System**: Web Audio API for procedural sound generation
- **Responsive Design**: CSS Grid and Flexbox for all screen sizes

### Game Logic

The game implements:
- Turn-based gameplay with X and O
- Win detection for all possible combinations
- Draw detection when board is full
- Score persistence during session
- Move validation and game state management

## 📱 Screenshots

### Desktop View
- Beautiful gradient background
- Large, interactive game board
- Score tracking and player customization

### Mobile View
- Fully responsive design
- Touch-friendly interface
- Optimized for small screens

## 🧪 Testing

Run the test suite:

```bash
npm test
```

Tests cover:
- Game rendering
- Player interactions
- Move validation
- UI element presence

## 📦 Deployment

The app can be deployed to any static hosting service:

- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Use `gh-pages` package

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Inspired by the classic Tic Tac Toe game
- Built with modern web technologies
- Designed for an excellent user experience

---

**Enjoy playing! 🎉**

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
