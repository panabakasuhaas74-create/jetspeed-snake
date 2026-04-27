import React, { useState, useEffect, useCallback, useRef } from 'react';

const GRID_SIZE = 20;
const INITIAL_SNAKE = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = { x: 0, y: -1 };
const BASE_SPEED = 150;

type Point = { x: number; y: number };

export const SnakeGame: React.FC = () => {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [direction, setDirection] = useState<Point>(INITIAL_DIRECTION);
  const [food, setFood] = useState<Point>({ x: 5, y: 5 });
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);

  const directionRef = useRef(direction);
  const boardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    directionRef.current = direction;
  }, [direction]);

  const generateFood = useCallback((currentSnake: Point[]): Point => {
    let newFood: Point;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * GRID_SIZE),
        y: Math.floor(Math.random() * GRID_SIZE),
      };
      const onSnake = currentSnake.some(segment => segment.x === newFood.x && segment.y === newFood.y);
      if (!onSnake) break;
    }
    return newFood;
  }, []);

  const resetGame = () => {
    setSnake(INITIAL_SNAKE);
    setDirection(INITIAL_DIRECTION);
    setScore(0);
    setGameOver(false);
    setFood(generateFood(INITIAL_SNAKE));
    setHasStarted(false);
    setIsPaused(false);
    boardRef.current?.focus();
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
      }

      if (!hasStarted && ["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "w", "a", "s", "d"].includes(e.key)) {
        setHasStarted(true);
      }

      if (e.key === " ") {
        setIsPaused(p => !p);
        return;
      }

      const { x, y } = directionRef.current;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
          if (y !== 1) setDirection({ x: 0, y: -1 });
          break;
        case 'ArrowDown':
        case 's':
        case 'S':
          if (y !== -1) setDirection({ x: 0, y: 1 });
          break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
          if (x !== 1) setDirection({ x: -1, y: 0 });
          break;
        case 'ArrowRight':
        case 'd':
        case 'D':
          if (x !== -1) setDirection({ x: 1, y: 0 });
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted || gameOver || isPaused) return;

    const speed = Math.max(50, BASE_SPEED - score * 2);

    const moveSnake = () => {
      setSnake(prevSnake => {
        const head = prevSnake[0];
        const currentDirection = directionRef.current;
        const newHead = { x: head.x + currentDirection.x, y: head.y + currentDirection.y };

        if (
          newHead.x < 0 ||
          newHead.x >= GRID_SIZE ||
          newHead.y < 0 ||
          newHead.y >= GRID_SIZE
        ) {
          setGameOver(true);
          return prevSnake;
        }

        if (prevSnake.some(segment => segment.x === newHead.x && segment.y === newHead.y)) {
          setGameOver(true);
          return prevSnake;
        }

        const newSnake = [newHead, ...prevSnake];

        if (newHead.x === food.x && newHead.y === food.y) {
          setScore(s => s + 10);
          setFood(generateFood(newSnake));
        } else {
          newSnake.pop();
        }

        return newSnake;
      });
    };

    const intervalId = setInterval(moveSnake, speed);
    return () => clearInterval(intervalId);
  }, [hasStarted, gameOver, isPaused, food, generateFood, score]);

  useEffect(() => {
    if (boardRef.current) {
      boardRef.current.focus();
    }
  }, []);

  return (
    <div className="flex flex-col items-center w-full max-w-[400px]">
      <div className="mb-4 flex w-full items-end justify-between px-2">
        <div>
          <div className="text-[10px] opacity-50 uppercase tracking-widest text-left">Current Score</div>
          <div className="text-4xl font-bold text-[#FF2E63] drop-shadow-[0_0_5px_rgba(255,46,99,0.5)] leading-none mt-1">
            {score.toString()}
          </div>
        </div>
        {isPaused && !gameOver && hasStarted && (
          <div className="animate-pulse font-bold tracking-widest text-[#08D9D6] drop-shadow-[0_0_5px_rgba(8,217,214,0.5)]">
            PAUSED
          </div>
        )}
      </div>

      <div className="border border-[#08D9D6] shadow-[0_0_10px_rgba(8,217,214,0.3)] rounded-lg p-2 bg-[#050505] relative w-full flex justify-center">
        <div 
          ref={boardRef}
          tabIndex={0}
          className="grid aspect-square w-full gap-0 border border-white/10 outline-none"
          style={{
            gridTemplateColumns: `repeat(${GRID_SIZE}, 1fr)`,
            gridTemplateRows: `repeat(${GRID_SIZE}, 1fr)`,
          }}
          onClick={() => boardRef.current?.focus()}
        >
          {Array.from({ length: GRID_SIZE * GRID_SIZE }).map((_, i) => {
            const x = i % GRID_SIZE;
            const y = Math.floor(i / GRID_SIZE);
            
            const isSnakeHead = snake[0].x === x && snake[0].y === y;
            const isSnakeBody = snake.some((segment, index) => index !== 0 && segment.x === x && segment.y === y);
            const isFood = food.x === x && food.y === y;

            return (
              <div
                key={i}
                className={`h-full w-full border border-[#222] transition-none ${
                  isSnakeHead
                    ? 'bg-[#08D9D6] shadow-[0_0_12px_#08D9D6] relative z-10'
                    : isSnakeBody
                    ? 'bg-[#39FF14] shadow-[0_0_8px_#39FF14] relative z-10'
                    : isFood
                    ? 'bg-[#FF2E63] shadow-[0_0_10px_#FF2E63] rounded-full relative z-10 scale-[0.8]'
                    : 'bg-[#111] opacity-60' // empty cell
                }`}
              />
            );
          })}

          {/* Overlays */}
          {(!hasStarted && !gameOver) && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-[2px] z-20 m-2 rounded">
              <div className="text-center">
                <p className="mb-2 text-xl font-bold tracking-widest text-[#08D9D6] drop-shadow-[0_0_5px_rgba(8,217,214,0.5)] animate-pulse">
                  WAITING INPUT
                </p>
              </div>
            </div>
          )}

          {gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/80 backdrop-blur-sm z-20 m-2 rounded">
              <h3 className="mb-2 text-3xl font-black tracking-widest text-[#FF2E63] drop-shadow-[0_0_15px_rgba(255,46,99,0.8)]">
                SYS_FAILURE
              </h3>
              <button
                onClick={resetGame}
                className="mt-4 rounded border border-[#08D9D6] bg-transparent px-6 py-2 text-xs font-bold tracking-widest text-[#08D9D6] shadow-[0_0_15px_rgba(8,217,214,0.4)] transition-all hover:bg-[#08D9D6] hover:text-black"
              >
                REBOOT
              </button>
            </div>
          )}
        </div>
        
        <div className="absolute top-4 right-4 bg-black/80 px-2 py-1 md:px-4 md:py-2 border border-[#08D9D6]/30 rounded text-[8px] md:text-xs pointer-events-none z-30">
           <span className="opacity-60 hidden md:inline">SYS_STATE:</span> <span className="text-[#39FF14]">NOMINAL</span>
        </div>
      </div>

      {/* Mobile Controls */}
      <div className="mt-8 flex w-full max-w-[200px] flex-col items-center gap-2 sm:hidden z-20">
        <button 
          onClick={() => { if(directionRef.current.y !== 1) { setDirection({x: 0, y: -1}); setHasStarted(true); } }}
          className="h-12 w-12 rounded bg-white/5 border border-white/10 flex items-center justify-center text-[#e0e0e0] active:bg-[#08D9D6] active:text-black"
        >
          ▲
        </button>
        <div className="flex gap-2">
          <button 
            onClick={() => { if(directionRef.current.x !== 1) { setDirection({x: -1, y: 0}); setHasStarted(true); } }}
            className="h-12 w-12 rounded bg-white/5 border border-white/10 flex items-center justify-center text-[#e0e0e0] active:bg-[#08D9D6] active:text-black"
          >
            ◀
          </button>
          <button
            onClick={() => setIsPaused(p => !p)}
            className="h-12 w-12 rounded bg-white/5 border border-[#FF2E63]/50 flex items-center justify-center text-[#FF2E63] active:bg-[#FF2E63] active:text-black font-bold text-xs"
          >
            {isPaused ? "RES" : "PAU"}
          </button>
          <button 
            onClick={() => { if(directionRef.current.x !== -1) { setDirection({x: 1, y: 0}); setHasStarted(true); } }}
            className="h-12 w-12 rounded bg-white/5 border border-white/10 flex items-center justify-center text-[#e0e0e0] active:bg-[#08D9D6] active:text-black"
          >
            ▶
          </button>
        </div>
        <button 
          onClick={() => { if(directionRef.current.y !== -1) { setDirection({x: 0, y: 1}); setHasStarted(true); } }}
          className="h-12 w-12 rounded bg-white/5 border border-white/10 flex items-center justify-center text-[#e0e0e0] active:bg-[#08D9D6] active:text-black"
        >
          ▼
        </button>
      </div>
    </div>
  );
};
