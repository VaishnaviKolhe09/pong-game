import React, { useState, useEffect, useRef } from 'react';

const PongGame = () => {
  const canvasRef = useRef(null);
  const [score, setScore] = useState({ player: 0, computer: 0 });
  const gameStateRef = useRef({
    ballX: 400,
    ballY: 300,
    ballSpeedX: 5,
    ballSpeedY: 5,
    ballRadius: 8,
    paddleHeight: 100,
    paddleWidth: 10,
    playerY: 250,
    computerY: 250,
    playerScore: 0,
    computerScore: 0,
    gameRunning: true,
  });

  const keysPressed = useRef({});

  useEffect(() => {
    const handleKeyDown = (e) => {
      keysPressed.current[e.key.toLowerCase()] = true;
    };

    const handleKeyUp = (e) => {
      keysPressed.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const gameState = gameStateRef.current;
    let animationId;

    const updateGame = () => {
      // Update player paddle with arrow keys
      if (keysPressed.current['arrowup']) {
        gameState.playerY = Math.max(0, gameState.playerY - 7);
      }
      if (keysPressed.current['arrowdown']) {
        gameState.playerY = Math.min(canvas.height - gameState.paddleHeight, gameState.playerY + 7);
      }

      // Update ball position
      gameState.ballX += gameState.ballSpeedX;
      gameState.ballY += gameState.ballSpeedY;

      // Ball collision with top and bottom walls
      if (gameState.ballY - gameState.ballRadius < 0 || gameState.ballY + gameState.ballRadius > canvas.height) {
        gameState.ballSpeedY = -gameState.ballSpeedY;
        gameState.ballY = Math.max(gameState.ballRadius, Math.min(canvas.height - gameState.ballRadius, gameState.ballY));
      }

      // Computer AI
      const computerPaddleCenterY = gameState.computerY + gameState.paddleHeight / 2;
      if (computerPaddleCenterY < gameState.ballY - 35) {
        gameState.computerY = Math.min(canvas.height - gameState.paddleHeight, gameState.computerY + 5);
      } else if (computerPaddleCenterY > gameState.ballY + 35) {
        gameState.computerY = Math.max(0, gameState.computerY - 5);
      }

      // Ball collision with player paddle (left)
      if (
        gameState.ballX - gameState.ballRadius < 30 &&
        gameState.ballY > gameState.playerY &&
        gameState.ballY < gameState.playerY + gameState.paddleHeight
      ) {
        gameState.ballSpeedX = -gameState.ballSpeedX;
        gameState.ballX = 30 + gameState.ballRadius;
        // Add spin based on where ball hits paddle
        gameState.ballSpeedY += (gameState.ballY - (gameState.playerY + gameState.paddleHeight / 2)) * 0.2;
      }

      // Ball collision with computer paddle (right)
      if (
        gameState.ballX + gameState.ballRadius > canvas.width - 30 &&
        gameState.ballY > gameState.computerY &&
        gameState.ballY < gameState.computerY + gameState.paddleHeight
      ) {
        gameState.ballSpeedX = -gameState.ballSpeedX;
        gameState.ballX = canvas.width - 30 - gameState.ballRadius;
        // Add spin based on where ball hits paddle
        gameState.ballSpeedY += (gameState.ballY - (gameState.computerY + gameState.paddleHeight / 2)) * 0.2;
      }

      // Ball out of bounds - score points
      if (gameState.ballX < 0) {
        gameState.computerScore++;
        resetBall(gameState, canvas);
      }
      if (gameState.ballX > canvas.width) {
        gameState.playerScore++;
        resetBall(gameState, canvas);
      }

      setScore({ player: gameState.playerScore, computer: gameState.computerScore });

      // Draw game
      drawGame(ctx, canvas, gameState);
      animationId = requestAnimationFrame(updateGame);
    };

    updateGame();

    return () => cancelAnimationFrame(animationId);
  }, []);

  const resetBall = (gameState, canvas) => {
    gameState.ballX = canvas.width / 2;
    gameState.ballY = canvas.height / 2;
    gameState.ballSpeedX = (Math.random() > 0.5 ? 1 : -1) * 5;
    gameState.ballSpeedY = (Math.random() - 0.5) * 8;
  };

  const drawGame = (ctx, canvas, gameState) => {
    // Clear canvas
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw center line
    ctx.strokeStyle = '#fff';
    ctx.setLineDash([10, 10]);
    ctx.beginPath();
    ctx.moveTo(canvas.width / 2, 0);
    ctx.lineTo(canvas.width / 2, canvas.height);
    ctx.stroke();
    ctx.setLineDash([]);

    // Draw paddles
    ctx.fillStyle = '#fff';
    ctx.fillRect(20, gameState.playerY, gameState.paddleWidth, gameState.paddleHeight);
    ctx.fillRect(canvas.width - 30, gameState.computerY, gameState.paddleWidth, gameState.paddleHeight);

    // Draw ball
    ctx.beginPath();
    ctx.arc(gameState.ballX, gameState.ballY, gameState.ballRadius, 0, Math.PI * 2);
    ctx.fill();
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900">
      <h1 className="text-4xl font-bold text-white mb-4">PONG Game</h1>
      
      <div className="mb-4 flex gap-8 text-white text-2xl font-bold">
        <div>Player: {score.player}</div>
        <div>Computer: {score.computer}</div>
      </div>

      <canvas
        ref={canvasRef}
        width={800}
        height={600}
        className="border-4 border-white bg-black"
      />

      <div className="mt-6 text-white text-center">
        <p className="text-lg mb-2">Controls:</p>
        <p>↑ ↓ - Move Left Paddle</p>
        <p className="text-sm text-gray-400 mt-2">Computer controls the right paddle</p>
      </div>
    </div>
  );
};

export default PongGame;