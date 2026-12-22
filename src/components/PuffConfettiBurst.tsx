import React from "react";

interface ConfettiPiece {
  id: string;
  src?: string;
  size: number;
  tx: string;
  ty: string;
  rot: string;
  sc: string;
  delay: string;
  isGrain?: boolean;
}

const CONFETTI_PIECES: ConfettiPiece[] = [
  // Top-left real baked jowar puff
  { id: "p1", src: "/images/confetti/puff-1.png", size: 46, tx: "-112px", ty: "-88px", rot: "-24deg", sc: "1", delay: "0ms" },
  // Top-right real baked jowar puff
  { id: "p2", src: "/images/confetti/puff-2.png", size: 44, tx: "110px", ty: "-78px", rot: "28deg", sc: "0.96", delay: "35ms" },
  // Mid-left real baked jowar puff
  { id: "p3", src: "/images/confetti/puff-3.png", size: 38, tx: "-124px", ty: "24px", rot: "-38deg", sc: "0.92", delay: "60ms" },
  // Bottom-right real baked jowar puff
  { id: "p4", src: "/images/confetti/puff-1.png", size: 42, tx: "118px", ty: "66px", rot: "34deg", sc: "0.95", delay: "45ms" },
  // Bottom-left golden jowar grain cluster
  { id: "g1", size: 16, tx: "-94px", ty: "92px", rot: "-18deg", sc: "1", delay: "75ms", isGrain: true },
  // Upper-right golden jowar grain cluster
  { id: "g2", size: 14, tx: "86px", ty: "-108px", rot: "22deg", sc: "1", delay: "85ms", isGrain: true },
];

/**
 * Radial Jowar & Puff Confetti Burst
 * Sits behind the product pouch (z-[6]); flies outward toward the corners on card hover
 * and retracts smoothly back behind the packet when hover ends.
 */
export function PuffConfettiBurst() {
  return (
    <div aria-hidden="true" className="absolute inset-0 z-[6] pointer-events-none overflow-hidden">
      {CONFETTI_PIECES.map((piece) => {
        const vars = {
          "--tx": piece.tx,
          "--ty": piece.ty,
          "--rot": piece.rot,
          "--sc": piece.sc,
          "--delay": piece.delay,
        } as React.CSSProperties;

        if (piece.isGrain) {
          return (
            <span
              key={piece.id}
              style={{ ...vars, width: piece.size, height: piece.size }}
              className="snax-confetti-piece rounded-full bg-gradient-to-br from-[#FFE29A] via-[#F2B74B] to-[#C67D1A] ring-1 ring-white/40"
            />
          );
        }

        return (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            key={piece.id}
            src={piece.src}
            alt=""
            width={piece.size}
            height={piece.size}
            style={{ ...vars, width: piece.size, height: "auto" }}
            className="snax-confetti-piece select-none"
          />
        );
      })}
    </div>
  );
}
