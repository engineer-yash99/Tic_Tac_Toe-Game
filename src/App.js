import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winner, setWinner] = useState(null);
  const [gameOver, setGameOver] = useState(false);
  const [winningLine, setWinningLine] = useState([]);
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 });
  const [playerNames, setPlayerNames] = useState({ X: 'Player X', O: 'Player O' });
  const [showCelebration, setShowCelebration] = useState(false);
  const [gameHistory, setGameHistory] = useState([]);
  const audioContextRef = useRef(null);

  const calculateWinner = (squares) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];

    for (let i = 0; i < lines.length; i++) {
      const [a, b, c] = lines[i];
      if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
        return { winner: squares[a], line: lines[i] };
      }
    }
    return null;
  };

  const playSound = (frequency, duration, type = 'sine') => {
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || window.webkitAudioContext)();
    }
    const context = audioContextRef.current;
    const oscillator = context.createOscillator();
    const gainNode = context.createGain();

    oscillator.connect(gainNode);
    gainNode.connect(context.destination);

    oscillator.frequency.setValueAtTime(frequency, context.currentTime);
    oscillator.type = type;

    gainNode.gain.setValueAtTime(0.3, context.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, context.currentTime + duration);

    oscillator.start(context.currentTime);
    oscillator.stop(context.currentTime + duration);
  };

  const handleClick = (index) => {
    if (board[index] || winner) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? 'X' : 'O';
    setBoard(newBoard);
    setIsXNext(!isXNext);

    // Play click sound
    playSound(800, 0.1);

    // Add to history
    setGameHistory([...gameHistory, { index, player: isXNext ? 'X' : 'O' }]);
  };

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinner(null);
    setGameOver(false);
    setWinningLine([]);
    setShowCelebration(false);
    setGameHistory([]);
  };

  const resetScores = () => {
    setScores({ X: 0, O: 0, draws: 0 });
  };

  const updatePlayerName = (player, name) => {
    setPlayerNames({ ...playerNames, [player]: name });
  };

  useEffect(() => {
    const result = calculateWinner(board);
    if (result) {
      setWinner(result.winner);
      setWinningLine(result.line);
      setGameOver(true);
      setScores(prev => ({ ...prev, [result.winner]: prev[result.winner] + 1 }));
      setShowCelebration(true);

      // Play win sound
      setTimeout(() => {
        playSound(523, 0.3); // C5
        setTimeout(() => playSound(659, 0.3), 100); // E5
        setTimeout(() => playSound(784, 0.5), 200); // G5
      }, 500);

      setTimeout(() => setShowCelebration(false), 3000);
    } else if (board.every(square => square !== null)) {
      setGameOver(true);
      setScores(prev => ({ ...prev, draws: prev.draws + 1 }));

      // Play draw sound
      setTimeout(() => {
        playSound(300, 0.2);
        setTimeout(() => playSound(250, 0.2), 100);
        setTimeout(() => playSound(200, 0.3), 200);
      }, 500);
    }
  }, [board]);

  const renderSquare = (index) => {
    const isWinningSquare = winningLine.includes(index);
    return (
      <button
        key={index}
        className={`square ${board[index] ? 'filled' : ''} ${isWinningSquare ? 'winning' : ''}`}
        onClick={() => handleClick(index)}
        disabled={gameOver}
      >
        <span className={`symbol ${board[index]}`}>{board[index]}</span>
      </button>
    );
  };

  const getStatus = () => {
    if (winner) {
      return `🎉 ${playerNames[winner]} Wins! 🎉`;
    } else if (gameOver) {
      return "🤝 It's a Draw! 🤝";
    } else {
      return `${playerNames[isXNext ? 'X' : 'O']}'s Turn (${isXNext ? 'X' : 'O'})`;
    }
  };

  return (
    <div className="App">
      {showCelebration && <div className="celebration">🎊</div>}
      <div className="game">
        <h1 className="title">🎮 Tic Tac Toe 🎮</h1>

        <div className="player-setup">
          <div className="player-input">
            <label>Player X:</label>
            <input
              type="text"
              value={playerNames.X}
              onChange={(e) => updatePlayerName('X', e.target.value)}
              maxLength={15}
            />
          </div>
          <div className="player-input">
            <label>Player O:</label>
            <input
              type="text"
              value={playerNames.O}
              onChange={(e) => updatePlayerName('O', e.target.value)}
              maxLength={15}
            />
          </div>
        </div>

        <div className="scores">
          <div className="score-item">
            <span className="player-name">{playerNames.X}</span>
            <span className="score">{scores.X}</span>
          </div>
          <div className="score-item draws">
            <span className="player-name">Draws</span>
            <span className="score">{scores.draws}</span>
          </div>
          <div className="score-item">
            <span className="player-name">{playerNames.O}</span>
            <span className="score">{scores.O}</span>
          </div>
        </div>

        <div className="status">{getStatus()}</div>

        <div className="board">
          <div className="board-row">
            {renderSquare(0)}
            {renderSquare(1)}
            {renderSquare(2)}
          </div>
          <div className="board-row">
            {renderSquare(3)}
            {renderSquare(4)}
            {renderSquare(5)}
          </div>
          <div className="board-row">
            {renderSquare(6)}
            {renderSquare(7)}
            {renderSquare(8)}
          </div>
        </div>

        <div className="button-group">
          <button className="reset-button" onClick={resetGame}>
            🔄 New Game
          </button>
          <button className="reset-scores-button" onClick={resetScores}>
            🗑️ Reset Scores
          </button>
        </div>

        {gameHistory.length > 0 && (
          <div className="game-info">
            <h3>Move History</h3>
            <div className="history">
              {gameHistory.map((move, index) => (
                <span key={index} className="move">
                  {index + 1}. {playerNames[move.player]} ({move.player})
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
