// このページ用に描いたイラスト
const SKIN = "#F6CFAE";
const LINE = "#5A4638";

function Face({ x, y }: { x: number; y: number }) {
  return (
    <g stroke={LINE} strokeWidth="3" fill="none" strokeLinecap="round">
      <path d={`M${x - 17} ${y}q6 -7 12 0`} />
      <path d={`M${x + 5} ${y}q6 -7 12 0`} />
      <path d={`M${x - 9} ${y + 15}q9 9 18 0`} />
      <circle cx={x - 22} cy={y + 11} r="6" fill="#F2A58E" stroke="none" opacity="0.6" />
      <circle cx={x + 22} cy={y + 11} r="6" fill="#F2A58E" stroke="none" opacity="0.6" />
    </g>
  );
}

export function HeroIllustration({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 440" className={className} role="img" aria-label="介護職員がお年寄りと一緒にスマートフォンを見て笑っているイラスト">
      <path d="M62 120C110 30 250 10 370 45s180 130 150 240-150 150-280 135S40 360 28 275 30 180 62 120Z" fill="#FBE8D0" />
      {/* 窓 */}
      <rect x="190" y="62" width="180" height="150" rx="88" fill="#D5ECF3" />
      <path d="M190 178q50-40 95-12t85-18v32q0 32-32 32H222q-32 0-32-32Z" fill="#BFDDB4" />
      <circle cx="325" cy="112" r="20" fill="#FFD784" />
      <path d="M280 64v148M192 138h176" stroke="#FFF8EE" strokeWidth="8" />
      {/* 鉢植え */}
      <g fill="#7FAE83">
        <ellipse cx="82" cy="262" rx="18" ry="44" transform="rotate(-28 82 262)" />
        <ellipse cx="108" cy="250" rx="18" ry="52" />
        <ellipse cx="134" cy="264" rx="18" ry="42" transform="rotate(30 134 264)" />
      </g>
      <path d="M76 296h64l-10 70H86Z" fill="#D98E63" />
      {/* いす */}
      <rect x="135" y="245" width="170" height="130" rx="42" fill="#E3B083" />
      {/* お年寄り */}
      <circle cx="220" cy="155" r="30" fill="#D9D4CE" />
      <circle cx="220" cy="214" r="58" fill="#D9D4CE" />
      <circle cx="222" cy="226" r="46" fill={SKIN} />
      <path d="M176 222q4-48 48-46t44 44q-30-4-46-24-16 24-46 26Z" fill="#D9D4CE" />
      <Face x={222} y={228} />
      <path d="M150 385q0-118 72-118t72 118Z" fill="#B9A7C9" />
      <path d="M200 272l22 30 22-30Z" fill="#FFF8EE" />
      {/* 職員 */}
      <circle cx="368" cy="182" r="55" fill="#6B4A35" />
      <circle cx="420" cy="170" r="24" fill="#6B4A35" />
      <circle cx="362" cy="195" r="44" fill={SKIN} />
      <path d="M318 190q6-46 50-45t40 40q-34 2-54-20-10 20-36 25Z" fill="#6B4A35" />
      <Face x={358} y={198} />
      <path d="M290 392q0-154 76-154t80 154Z" fill="#8DBD9B" />
      <path d="M344 243l21 26 21-26Z" fill="#FFF8EE" />
      <path d="M344 248l-8 60M386 248l10 60" stroke="#F4A261" strokeWidth="7" fill="none" />
      <path d="M322 304q44 10 88 0l12 88H312Z" fill="#F4A261" />
      {/* うでとスマートフォン */}
      <path d="M322 290q-26 46-62 34" stroke="#8DBD9B" strokeWidth="28" fill="none" strokeLinecap="round" />
      <g transform="rotate(-10 262 308)">
        <rect x="238" y="272" width="48" height="78" rx="9" fill="#4A3B31" />
        <rect x="243" y="280" width="38" height="60" rx="3" fill="#FFF4E4" />
        <path d="M262 322c-20-12-14-28-4-25 3 1 4 4 4 4s1-3 4-4c10-3 16 13-4 25Z" fill="#E76F51" />
      </g>
      <circle cx="262" cy="340" r="15" fill={SKIN} />
      {/* テーブル */}
      <rect x="60" y="372" width="440" height="24" rx="12" fill="#C98F62" />
      <path d="M92 396v34M468 396v34" stroke="#C98F62" strokeWidth="16" strokeLinecap="round" />
      <rect x="392" y="346" width="34" height="28" rx="8" fill="#FFF8EE" />
      <path d="M426 352q16 2 0 16" stroke="#FFF8EE" strokeWidth="6" fill="none" />
      <path d="M402 336q-8-10 2-18M416 336q-8-10 2-18" stroke="#D9C3A8" strokeWidth="4" fill="none" strokeLinecap="round" />
      {/* いいね */}
      <path d="M470 118c-34-20-24-48-6-43 5 2 6 7 6 7s1-5 6-7c18-5 28 23-6 43Z" fill="#F28F79" />
      <path d="M504 172c-19-11-13-27-3-24 3 1 3 4 3 4s0-3 3-4c10-3 16 13-3 24Z" fill="#F4B183" />
      <path d="M96 140c-20-12-14-29-3-25 3 1 3 4 3 4s0-3 3-4c11-4 17 13-3 25Z" fill="#F4B183" />
    </svg>
  );
}
