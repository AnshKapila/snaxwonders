import React from "react";

interface BurstPlacement {
  id: string;
  tx: string;
  ty: string;
  rot: string;
  sc: string;
  delay: string;
  kind: "primary" | "secondary" | "herb";
}

const PLACEMENTS: BurstPlacement[] = [
  { id: "tl", tx: "-110px", ty: "-86px", rot: "-24deg", sc: "1", delay: "0ms", kind: "primary" },
  { id: "tr", tx: "110px", ty: "-76px", rot: "28deg", sc: "0.95", delay: "35ms", kind: "secondary" },
  { id: "ml", tx: "-126px", ty: "24px", rot: "-34deg", sc: "0.92", delay: "55ms", kind: "secondary" },
  { id: "br", tx: "116px", ty: "68px", rot: "30deg", sc: "0.98", delay: "40ms", kind: "primary" },
  { id: "bl", tx: "-96px", ty: "92px", rot: "-18deg", sc: "0.9", delay: "70ms", kind: "herb" },
  { id: "utr", tx: "82px", ty: "-108px", rot: "22deg", sc: "0.85", delay: "85ms", kind: "herb" },
];

function OnionRing() {
  return (
    <svg width="42" height="42" viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="19" fill="#FFF2F7" stroke="#8C2A62" strokeWidth="4.2" />
      <circle cx="24" cy="24" r="13" fill="none" stroke="#B44D85" strokeWidth="2.8" />
      <circle cx="24" cy="24" r="7.5" fill="none" stroke="#D17CA9" strokeWidth="2" />
    </svg>
  );
}

function CreamSwirl() {
  return (
    <svg width="44" height="40" viewBox="0 0 50 44" fill="none" aria-hidden="true">
      <path
        d="M10 30C6 24 10 15 19 14C20 8 27 4 33 8C39 10 44 17 41 25C43 32 36 39 25 39C15 39 11 35 10 30Z"
        fill="#FFFFFF"
        stroke="#E4E9DA"
        strokeWidth="1.5"
      />
      <path
        d="M18 24C18 19 23 15 29 17C26 19 24 23 26 26C28 29 33 28 34 25"
        stroke="#DDE6CF"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <ellipse cx="21" cy="18" rx="3" ry="1.8" fill="#F4FAEC" />
    </svg>
  );
}

function CheeseCube() {
  return (
    <svg width="42" height="40" viewBox="0 0 48 46" fill="none" aria-hidden="true">
      <polygon points="24,5 43,14 24,23 5,14" fill="#FFE066" />
      <polygon points="5,14 24,23 24,41 5,32" fill="#F5A623" />
      <polygon points="24,23 43,14 43,32 24,41" fill="#D9820B" />
      <ellipse cx="14" cy="25" rx="3" ry="2.2" fill="#D9820B" opacity="0.55" />
      <ellipse cx="33" cy="29" rx="2.6" ry="2" fill="#9E5600" opacity="0.45" />
      <ellipse cx="26" cy="13" rx="2.4" ry="1.4" fill="#E89D16" opacity="0.55" />
    </svg>
  );
}

function CheeseWedge() {
  return (
    <svg width="44" height="38" viewBox="0 0 50 42" fill="none" aria-hidden="true">
      <path d="M6 27L28 8L44 21L6 27Z" fill="#FFE57F" />
      <path d="M6 27L44 21V33L6 37V27Z" fill="#F5A623" />
      <circle cx="20" cy="30" r="2.8" fill="#C97808" opacity="0.55" />
      <circle cx="34" cy="27.5" r="2.2" fill="#C97808" opacity="0.5" />
      <ellipse cx="26" cy="18" rx="2.2" ry="1.2" fill="#E59819" opacity="0.5" />
    </svg>
  );
}

function CherryTomato() {
  return (
    <svg width="40" height="40" viewBox="0 0 46 46" fill="none" aria-hidden="true">
      <circle cx="23" cy="23" r="18" fill="#D91E2A" />
      <circle cx="23" cy="23" r="14.2" fill="#EE4B4B" />
      <path d="M23 11C18 14 16 19 19 22C21 20 22 15 23 11Z" fill="#B9131F" opacity="0.6" />
      <path d="M23 11C28 14 30 19 27 22C25 20 24 15 23 11Z" fill="#B9131F" opacity="0.6" />
      <path d="M12 24C15 29 19 32 22 27C19 25 15 24 12 24Z" fill="#B9131F" opacity="0.55" />
      <path d="M34 24C31 29 27 32 24 27C27 25 31 24 34 24Z" fill="#B9131F" opacity="0.55" />
      <circle cx="18" cy="18" r="1.4" fill="#FFE082" />
      <circle cx="28" cy="18" r="1.4" fill="#FFE082" />
      <circle cx="17.5" cy="28" r="1.3" fill="#FFE082" />
      <circle cx="28.5" cy="28" r="1.3" fill="#FFE082" />
      <ellipse cx="16" cy="13" rx="3.2" ry="1.4" transform="rotate(-28 16 13)" fill="#FFFFFF" opacity="0.45" />
    </svg>
  );
}

function TomatoSlice() {
  return (
    <svg width="40" height="36" viewBox="0 0 46 40" fill="none" aria-hidden="true">
      <path d="M5 24C5 13 13 6 23 6C33 6 41 13 41 24C41 30 33 34 23 34C13 34 5 30 5 24Z" fill="#C91823" />
      <path d="M9 23C9 15 15 10 23 10C31 10 37 15 37 23C37 27 31 30 23 30C15 30 9 27 9 23Z" fill="#F05454" />
      <ellipse cx="17" cy="21" rx="2.5" ry="1.5" fill="#FFE082" />
      <ellipse cx="29" cy="21" rx="2.5" ry="1.5" fill="#FFE082" />
    </svg>
  );
}

function HerbLeaf({ tone = "#2E7D20" }: { tone?: string }) {
  return (
    <svg width="32" height="28" viewBox="0 0 36 32" fill="none" aria-hidden="true">
      <path
        d="M5 26C5 14 14 5 31 5C30 20 21 28 5 26Z"
        fill={tone}
      />
      <path
        d="M7 24C14 18 21 13 28 8"
        stroke="#C6F09E"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

function renderFlavourPiece(flavourId: string, kind: BurstPlacement["kind"]) {
  if (flavourId === "cheese-herbs") {
    if (kind === "primary") return <CheeseCube />;
    if (kind === "secondary") return <CheeseWedge />;
    return <HerbLeaf tone="#367C2B" />;
  }

  if (flavourId === "tomato-oregano") {
    if (kind === "primary") return <CherryTomato />;
    if (kind === "secondary") return <TomatoSlice />;
    return <HerbLeaf tone="#2C6E2E" />;
  }

  // Default: cream-onion
  if (kind === "primary") return <OnionRing />;
  if (kind === "secondary") return <CreamSwirl />;
  return <HerbLeaf tone="#32942A" />;
}

/**
 * Flavour-Specific Ingredient Confetti Burst
 * Sits behind the product pouch (z-[6]); flies outward toward the corners on card hover
 * and retracts smoothly back behind the packet when hover leaves.
 */
export function PuffConfettiBurst({ flavourId = "cream-onion" }: { flavourId?: string }) {
  return (
    <div aria-hidden="true" className="absolute inset-0 z-[6] pointer-events-none overflow-hidden">
      {PLACEMENTS.map((piece) => {
        const vars = {
          "--tx": piece.tx,
          "--ty": piece.ty,
          "--rot": piece.rot,
          "--sc": piece.sc,
          "--delay": piece.delay,
        } as React.CSSProperties;

        return (
          <span
            key={`${flavourId}-${piece.id}`}
            style={vars}
            className="snax-confetti-piece select-none"
          >
            {renderFlavourPiece(flavourId, piece.kind)}
          </span>
        );
      })}
    </div>
  );
}
