import React, { useState, useEffect, useCallback, useRef } from 'react';
import { Play, RotateCcw, Trophy } from 'lucide-react';
import { Position } from '../types';

const GRID_SIZE = 20;
const INITIAL_SNAKE: Position[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const INITIAL_SPEED = 150;

export default function SnakeGame() {
  const [snake, setSnake] = useState<Position[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Position>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Position>({ x: 5, y: 5 });
  const [gameOver, setGameOver] = useState<boolean>(false);
  const [isPaused, setIsPaused] = useState<boolean>(true);
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScore] = useState<number>(0);

  const directionRef = useRef(direction);
  
  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const generateFood = useCallback((currentSnake: Position[]) => {
    let newFood: Position;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      // eslint-disable-next-line no-loop-func
      const isOnSnake = currentSnake.some(
        (segment) => segment.x === newFood.x && segment.y === newFood.y
      );
      if (!isOnSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setIsPaused(false);
    setFood(generateFood(INITIAL_SNAKE));
  };

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      // Prevent zooming/scrolling
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', ' '].includes(e.key)) {
        e.preventDefault();
      }

      if (e.key === ' ' || e.key === 'Enter') {
        if (gameOver) resetGame();
        else setIsPaused((p) => !p);
        return;
      }

      if (isPaused || gameOver) return;

      const currentDir = directionRef.current;
      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (currentDir.y === 0) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (currentDir.y === 0) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (currentDir.x === 0) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (currentDir.x === 0) setDirection({ x: 1, y: 0 });
          break;
      }
    },
    [isPaused, gameOver]
  );

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  useEffect(() => {
    if (isPaused || gameOver) return;

    const moveSnake = () => {
      setSnake((prevSnake) => {
        const head = prevSnake[0];
        const newHead = {
          x: head.x + directionRef.current.x,
          y: head.y + directionRef.current.y,
        };

        // Check crash into walls
        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        // Check crash into self
        if (
          prevSnake.some(
            (segment) => segment.x === newHead.x && segment.y === newHead.y
          )
        ) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        // Check food collision
        if (newHead.x === food.x && newHead.y === food.y) {
          setScore((s) => {
            const nextScore = s + 10;
            if (nextScore > highScore) setHighScore(nextScore);
            return nextScore;
          });
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const speed = Math.max(50, INITIAL_SPEED - Math.floor(score / 50) * 10);
    const interval = setInterval(moveSnake, speed);
    return () => clearInterval(interval);
  }, [isPaused, gameOver, food, score, highScore, generateFood]);

  return (
    <div className="relative flex flex-col items-center bg-neutral-900 border border-neutral-800 rounded-2xl p-6 shadow-2xl shadow-cyan-900/20">
      
      {/* Header Info */}
      <div className="w-full flex justify-between items-center mb-6 px-2">
        <div className="flex flex-col">
          <span className="text-neutral-400 text-xs tracking-wider uppercase">Score</span>
          <span className="text-3xl font-mono text-cyan-400 drop-shadow-[0_0_8px_rgba(34,211,238,0.8)]">{score}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-neutral-400 text-xs tracking-wider uppercase flex items-center gap-1">
            <Trophy size={12} /> High Score
          </span>
          <span className="text-3xl font-mono text-fuchsia-400 drop-shadow-[0_0_8px_rgba(232,121,249,0.8)]">{highScore}</span>
        </div>
      </div>

      {/* Game Board */}
      <div 
        className="relative bg-neutral-950 border-2 border-neutral-800 shadow-[inset_0_0_20px_rgba(0,0,0,0.8)] overflow-hidden"
        style={{ width: 400, height: 400 }}
      >
        {/* Snake Rendering */}
        {snake.map((segment, index) => {
          const isHead = index === 0;
          return (
            <div
              key={`${segment.x}-${segment.y}-${index}`}
              className="absolute group"
              style={{
                left: `${(segment.x / GRID_SIZE) * 100}%`,
                top: `${(segment.y / GRID_SIZE) * 100}%`,
                width: `${100 / GRID_SIZE}%`,
                height: `${100 / GRID_SIZE}%`,
                padding: '1px',
              }}
            >
              <div 
                className={`w-full h-full rounded-[4px] ${isHead ? 'bg-cyan-300 shadow-[0_0_15px_rgba(103,232,249,1)]' : 'bg-cyan-600/80 shadow-[0_0_10px_rgba(8,145,178,0.6)]'}`}
              />
            </div>
          );
        })}

        {/* Food Rendering */}
        <div
          className="absolute"
          style={{
            left: `${(food.x / GRID_SIZE) * 100}%`,
            top: `${(food.y / GRID_SIZE) * 100}%`,
            width: `${100 / GRID_SIZE}%`,
            height: `${100 / GRID_SIZE}%`,
            padding: '2px',
          }}
        >
          <div className="w-full h-full bg-fuchsia-500 rounded-full shadow-[0_0_15px_rgba(217,70,239,1)] animate-pulse" />
        </div>

        {/* Overlays */}
        {(gameOver || isPaused) && (
          <div className="absolute inset-0 bg-neutral-950/80 backdrop-blur-sm flex flex-col items-center justify-center z-10 transition-opacity">
            {gameOver ? (
              <div className="text-center animate-in fade-in zoom-in duration-300">
                <h3 className="text-4xl font-bold text-red-500 mb-2 drop-shadow-[0_0_15px_rgba(239,68,68,0.8)]">SYSTEM FAILURE</h3>
                <p className="text-neutral-300 mb-6 font-mono text-sm">Final Score: {score}</p>
                <button
                  onClick={resetGame}
                  className="group relative px-6 py-3 bg-neutral-900 border border-neutral-700 hover:border-cyan-400 text-cyan-400 hover:text-cyan-300 font-mono text-sm uppercase tracking-wider rounded-lg transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-cyan-400/10 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300" />
                  <span className="relative flex items-center gap-2">
                    <RotateCcw size={16} /> Reboot Sequence
                  </span>
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsPaused(false)}
                className="group relative px-8 py-4 bg-neutral-900 border border-fuchsia-500/50 hover:border-fuchsia-400 text-fuchsia-400 font-mono text-lg uppercase tracking-widest rounded-xl transition-all duration-300 shadow-[0_0_20px_rgba(217,70,239,0.2)] hover:shadow-[0_0_30px_rgba(217,70,239,0.4)]"
              >
                <div className="absolute inset-0 bg-fuchsia-500/10 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                <span className="relative flex items-center gap-3">
                  <Play size={20} className="fill-fuchsia-400" /> Initialize
                </span>
              </button>
            )}
          </div>
        )}
      </div>
      
      {/* Instructions */}
      <div className="mt-6 text-neutral-500 font-mono text-xs uppercase tracking-widest flex items-center gap-4">
        <span>Use WASD or Arrows</span>
        <span className="w-1 h-1 bg-neutral-600 rounded-full"/>
        <span>Space to Pause</span>
      </div>
    </div>
  );
}
