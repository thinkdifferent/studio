"use client";

import React from 'react';
import { cn } from '@/lib/utils';

interface ChessBoardProps {
  fen: string;
}

const pieceMap: { [key: string]: { char: string, color: string } } = {
  // White pieces
  P: { char: '♙', color: 'text-white' },
  R: { char: '♖', color: 'text-white' },
  N: { char: '♘', color: 'text-white' },
  B: { char: '♗', color: 'text-white' },
  Q: { char: '♕', color: 'text-white' },
  K: { char: '♔', color: 'text-white' },
  // Black pieces
  p: { char: '♟︎', color: 'text-black' },
  r: { char: '♜', color: 'text-black' },
  n: { char: '♞', color: 'text-black' },
  b: { char: '♝', color: 'text-black' },
  q: { char: '♛', color: 'text-black' },
  k: { char: '♚', color: 'text-black' },
};


const ChessBoard: React.FC<ChessBoardProps> = ({ fen }) => {
  const board = React.useMemo(() => {
    try {
      const [fenBoard] = fen.split(' ');
      if (!fenBoard) return [];
      const ranks = fenBoard.split('/');
      const newBoard: (string | null)[][] = [];

      ranks.forEach(rank => {
        const row: (string | null)[] = [];
        for (const char of rank) {
          if (isNaN(parseInt(char))) {
            row.push(char);
          } else {
            for (let i = 0; i < parseInt(char); i++) {
              row.push(null);
            }
          }
        }
        newBoard.push(row);
      });
      return newBoard;
    } catch (e) {
      console.error("Invalid FEN string:", e);
      return [];
    }
  }, [fen]);

  if (board.length !== 8 || board.some(row => row.length !== 8)) {
    return <div className="text-destructive p-4 bg-destructive/10 rounded-md">Invalid FEN string provided. Could not render board.</div>;
  }

  return (
    <div className="aspect-square w-full max-w-md mx-auto shadow-lg rounded-md overflow-hidden border-4 border-card bg-secondary">
      {board.map((row, rowIndex) => (
        <div key={rowIndex} className="flex">
          {row.map((pieceChar, colIndex) => {
            const isLight = (rowIndex + colIndex) % 2 !== 0;
            const piece = pieceChar ? pieceMap[pieceChar] : null;
            return (
              <div
                key={`${rowIndex}-${colIndex}`}
                className={cn(
                  'w-[12.5%] aspect-square flex items-center justify-center',
                  isLight ? 'bg-secondary' : 'bg-primary/40'
                )}
              >
                {piece && (
                   <span className={cn("text-4xl md:text-5xl", piece.color)} style={{ textShadow: '0 2px 4px rgba(0,0,0,0.2)' }}>
                    {piece.char}
                  </span>
                )}
              </div>
            );
          })}
        </div>
      ))}
    </div>
  );
};

export default ChessBoard;
