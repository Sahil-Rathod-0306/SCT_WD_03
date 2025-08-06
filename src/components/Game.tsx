'use client';

import { useState, useEffect, useCallback } from 'react';
import Board from './Board';
import { calculateWinner, minimax, WinnerInfo } from '@/utils/gameLogic';

export default function Game() {
  const [squares, setSquares] = useState<(null | 'X' | 'O')[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [mode, setMode] = useState<'2-player' | 'vs-computer'>('2-player');
  const [status, setStatus] = useState('');
  const [winnerLine, setWinnerLine] = useState<number[] | null>(null);

  const winnerInfo: WinnerInfo | null = calculateWinner(squares);
  const winner = winnerInfo?.winner ?? null;
  const isDraw = !winner && squares.every(Boolean);

  useEffect(() => {
    if (winner) {
      setStatus(`Winner: ${winner}`);
      setWinnerLine(winnerInfo!.line);
    } else if (isDraw) {
      setStatus('Draw!');
      setWinnerLine(null);
    } else {
      setStatus(`Next: ${xIsNext ? 'X' : 'O'}`);
      setWinnerLine(null);
    }
  }, [xIsNext, winner, isDraw, winnerInfo]);

  const handleClick = useCallback((i: number) => {
    if (squares[i] || winner) return;
    const next = [...squares];
    next[i] = xIsNext ? 'X' : 'O';
    setSquares(next);
    setXIsNext(!xIsNext);
  }, [squares, xIsNext, winner]);

  useEffect(() => {
    if (mode === 'vs-computer' && !xIsNext && !winner && !isDraw) {
      const timer = setTimeout(() => {
        const move = minimax([...squares], 'O');
        if (move.index !== undefined && squares[move.index] === null) {
          handleClick(move.index);
        }
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [squares, xIsNext, mode, winner, isDraw, handleClick]);

  const reset = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    setStatus('');
    setWinnerLine(null);
  };

  return (
    
    <div className="flex flex-col items-center justify-center p-6">
      {/* Mode Buttons */}
      <div className="mb-6 flex space-x-4">
        <button
          className={`px-6 py-3 rounded-full text-lg font-semibold transition-all duration-300 ${
            mode === '2-player' ? 'bg-blue-600' : 'bg-gray-700 hover:bg-gray-600'
          }`}
          onClick={() => {
            setMode('2-player');
            reset();
          }}
        >
          2 Player Mode
        </button>
        <button
          className={`px-6 py-3 rounded-full text-lg font-semibold transition-all duration-300 ${
            mode === 'vs-computer' ? 'bg-purple-600' : 'bg-gray-700 hover:bg-gray-600'
          }`}
          onClick={() => {
            setMode('vs-computer');
            reset();
          }}
        >
          Vs Computer
        </button>
      </div>

      {/* Game status */}
      <div className="text-3xl font-semibold mb-6 text-yellow-300">{status}</div>

      {/* Board */}
      <Board squares={squares} onClick={handleClick} winningLine={winnerLine} />

      {/* Reset */}
      <button
        onClick={reset}
        className="mt-8 px-8 py-4 bg-gradient-to-r from-green-500 to-teal-500 text-white text-xl font-bold rounded-full shadow-xl hover:scale-105 transition-all"
      >
        Reset Game
      </button>
    </div>
  );
}
