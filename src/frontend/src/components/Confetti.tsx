import { useEffect, useState } from "react";

const COLORS = [
  "#D4B05A",
  "#9B5DE5",
  "#00BBF9",
  "#F15BB5",
  "#FEE440",
  "#5CCB7A",
];

interface Piece {
  id: number;
  left: number;
  color: string;
  duration: number;
  delay: number;
  size: number;
  shape: "square" | "circle";
}

function randomPiece(id: number): Piece {
  return {
    id,
    left: Math.random() * 100,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    duration: 2 + Math.random() * 2,
    delay: Math.random() * 1.5,
    size: 6 + Math.random() * 8,
    shape: Math.random() > 0.5 ? "square" : "circle",
  };
}

export function Confetti() {
  const [pieces] = useState<Piece[]>(() =>
    Array.from({ length: 80 }, (_, i) => randomPiece(i)),
  );
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 9999 }}>
      {pieces.map((p) => (
        <div
          key={p.id}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            width: p.size,
            height: p.size,
            background: p.color,
            borderRadius: p.shape === "circle" ? "50%" : "2px",
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
}
