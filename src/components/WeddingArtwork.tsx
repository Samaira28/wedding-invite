import React from 'react';

export function GaneshaEmblem({ className = 'w-14 h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Lord Ganesha Blessing Emblem"
      role="img"
    >
      {/* Subtle aura halo */}
      <circle cx="60" cy="56" r="46" stroke="#C59B27" strokeWidth="1" strokeDasharray="3 4" opacity="0.55" />
      <circle cx="60" cy="56" r="38" stroke="#C59B27" strokeWidth="0.75" opacity="0.4" />

      {/* Crown (Mukut) */}
      <path
        d="M44 38C46 28 52 21 60 16C68 21 74 28 76 38H44Z"
        fill="#C59B27"
        fillOpacity="0.16"
        stroke="#C59B27"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M51 33C54 27 57 23 60 20C63 23 66 27 69 33" stroke="#C59B27" strokeWidth="1.4" strokeLinecap="round" />
      <circle cx="60" cy="13.5" r="2.5" fill="#C59B27" />

      {/* Tilak */}
      <path d="M57 42V49M60 40.5V50.5M63 42V49" stroke="#6B1D2F" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="60" cy="45.5" r="1.4" fill="#C59B27" />

      {/* Ears */}
      <path
        d="M42 42C31 41 24 49 26 59C28 67 35 71 42 68"
        fill="#C59B27"
        fillOpacity="0.1"
        stroke="#C59B27"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M78 42C89 41 96 49 94 59C92 67 85 71 78 68"
        fill="#C59B27"
        fillOpacity="0.1"
        stroke="#C59B27"
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Head & Trunk */}
      <path
        d="M43 40C43 34 50 31 60 31C70 31 77 34 77 40C79 49 77 58 71 63C67 66 64 69 64 74C64 81 70 85 75 83C78 82 79 79 77 76"
        stroke="#C59B27"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M43 40C41 50 43 60 50 65C54 68 56 72 56 77C56 85 62 91 71 91C79 91 84 85 83 78"
        stroke="#C59B27"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Gentle Eyes */}
      <path d="M48 49C50 47.5 53 47.5 55 49" stroke="#6B1D2F" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M65 49C67 47.5 70 47.5 72 49" stroke="#6B1D2F" strokeWidth="1.5" strokeLinecap="round" />

      {/* Tusks */}
      <path d="M48 63C45 66 44 69 46 72" stroke="#C59B27" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M72 63C74 65 75 67 74 69" stroke="#C59B27" strokeWidth="1.8" strokeLinecap="round" />

      {/* Lotus Base */}
      <path
        d="M35 98C43 93 52 94 60 98C68 94 77 93 85 98C77 104 68 106 60 105C52 106 43 104 35 98Z"
        fill="#C59B27"
        fillOpacity="0.18"
        stroke="#C59B27"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function FloralDivider({ className = '' }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[#C59B27]/50 to-[#C59B27]" />
      <svg width="24" height="14" viewBox="0 0 24 14" fill="none">
        <path
          d="M12 1C13.8 4.2 17 5.5 22 7C17 8.5 13.8 9.8 12 13C10.2 9.8 7 8.5 2 7C7 5.5 10.2 4.2 12 1Z"
          stroke="#C59B27"
          strokeWidth="1.2"
          fill="#C59B27"
          fillOpacity="0.18"
        />
        <circle cx="12" cy="7" r="1.6" fill="#6B1D2F" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-l from-transparent via-[#C59B27]/50 to-[#C59B27]" />
    </div>
  );
}

/**
 * Calligraphic S & R monogram joined by an intertwined infinity-heart knot,
 * rendered in antique gold on deep royal maroon.
 */
export function SRMonogramLogo({ className = 'w-28 h-14' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 340 176"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Samaira and Rahul Monogram"
    >
      <defs>
        <linearGradient id="srLogoGold" x1="20" y1="24" x2="320" y2="152" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#F5E19A" />
          <stop offset="50%" stopColor="#E5C76B" />
          <stop offset="100%" stopColor="#C59B27" />
        </linearGradient>
      </defs>

      {/* Left calligraphic S flowing into bottom-left & upper-right of the infinity-heart */}
      <path
        d="M22 114 C44 92 78 72 95 44 C104 30 90 22 79 34 C66 48 80 86 98 114 C112 135 90 156 62 154 C36 152 28 128 48 116 C72 102 108 102 132 94"
        stroke="url(#srLogoGold)"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* S continuation through the center infinity-heart knot */}
      <path
        d="M128 106 C125 128 148 142 167 126 C176 118 179 96 192 84 C202 74 214 82 212 96"
        stroke="url(#srLogoGold)"
        strokeWidth="6.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Maroon weave separation behind overlapping R strand */}
      <path
        d="M248 56 C228 84 206 96 186 90 C172 86 164 74 148 75 C132 76 124 92 132 108"
        stroke="#6B1D2F"
        strokeWidth="12"
        strokeLinecap="round"
      />

      {/* Right calligraphic R upper sweeping strand into infinity-heart */}
      <path
        d="M254 48 C234 80 212 98 186 91 C172 87 164 74 148 75 C132 76 125 90 132 102"
        stroke="url(#srLogoGold)"
        strokeWidth="6.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Lower-right heart curve completing the infinity knot */}
      <path
        d="M150 116 C168 138 194 140 208 120 C215 110 214 98 210 92"
        stroke="#6B1D2F"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M152 117 C170 138 194 139 208 120 C214 111 214 100 211 94"
        stroke="url(#srLogoGold)"
        strokeWidth="6.2"
        strokeLinecap="round"
      />

      {/* Calligraphic R Stem */}
      <path
        d="M256 42 C242 84 228 122 216 146 C212 152 204 150 206 142"
        stroke="url(#srLogoGold)"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Calligraphic R Bowl & Swash Leg */}
      <path
        d="M252 54 C272 34 304 34 306 60 C308 86 276 102 246 98 C236 97 236 108 248 106 C264 104 276 122 288 138 C298 152 314 152 318 138"
        stroke="url(#srLogoGold)"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Stylized vector illustration of the Indian Bride & Groom in traditional royal attire
 * Inspired by the crimson lehenga, embroidered gold border, mehendi hands, kalire, cream sherwani, and banana leaves.
 */
export function BrideGroomIllustration({ className = 'w-full max-w-[340px]' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 460"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Illustration of Rahul and Samaira in traditional Indian wedding attire"
    >
      <defs>
        <linearGradient id="archBg" x1="210" y1="20" x2="210" y2="440" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#85253B" stopOpacity="0.55" />
          <stop offset="65%" stopColor="#521222" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#3B0B17" stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F3DC8D" />
          <stop offset="50%" stopColor="#C59B27" />
          <stop offset="100%" stopColor="#9A7214" />
        </linearGradient>
        <linearGradient id="lehengaGrad" x1="120" y1="210" x2="180" y2="430" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#9E1B32" />
          <stop offset="60%" stopColor="#721124" />
          <stop offset="100%" stopColor="#4D0A17" />
        </linearGradient>
        <linearGradient id="sherwaniGrad" x1="240" y1="185" x2="310" y2="420" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FAF5EB" />
          <stop offset="65%" stopColor="#EFE3CE" />
          <stop offset="100%" stopColor="#D8C7AC" />
        </linearGradient>
      </defs>

      {/* Outer Mandala Halo */}
      <circle cx="210" cy="185" r="142" stroke="#C59B27" strokeWidth="0.9" strokeDasharray="3 5" opacity="0.4" />
      <circle cx="210" cy="185" r="118" stroke="#E5C76B" strokeWidth="0.8" opacity="0.28" />

      {/* Mughal Royal Arch */}
      <path
        d="M52 440V195C52 128 112 72 210 24C308 72 368 128 368 195V440H52Z"
        fill="url(#archBg)"
        stroke="url(#goldGrad)"
        strokeWidth="2.2"
      />
      <path
        d="M64 440V200C64 138 119 86 210 40C301 86 356 138 356 200V440"
        stroke="#E5C76B"
        strokeWidth="0.9"
        strokeOpacity="0.5"
      />

      {/* Hanging Temple Bell & Marigold Toran Garland inside Arch */}
      <path d="M88 128C138 158 282 158 332 128" stroke="#E5C76B" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.7" />
      {[110, 145, 180, 210, 240, 275, 310].map((cx, idx) => (
        <circle
          key={cx}
          cx={cx}
          cy={142 + Math.sin(idx * 0.6) * 6}
          r={idx === 3 ? 6 : 4.5}
          fill={idx % 2 === 0 ? '#E5A93B' : '#D95B26'}
          opacity="0.85"
        />
      ))}

      {/* Subtle Tropical Banana Leaf Accent (homage to Page 1 of invite) */}
      <path
        d="M55 438C62 385 88 338 128 302C112 345 96 392 84 438H55Z"
        fill="#3F6A34"
        opacity="0.75"
      />
      <path
        d="M55 438C56 396 64 352 78 312C76 356 72 400 70 438H55Z"
        fill="#538544"
        opacity="0.7"
      />

      {/* ================= GROOM (Right Side) ================= */}
      {/* Groom Torso - Cream Sherwani */}
      <path
        d="M214 218C225 198 244 190 264 190C286 190 307 202 316 230L334 438H206L214 218Z"
        fill="url(#sherwaniGrad)"
        stroke="#C59B27"
        strokeWidth="1.5"
      />
      {/* Sherwani Center Gold Placket & Buttons */}
      <path d="M262 192V438" stroke="#C59B27" strokeWidth="2.2" />
      {[215, 236, 257, 278, 299].map((y) => (
        <circle key={y} cx="262" cy={y} r="2.6" fill="#C59B27" />
      ))}
      {/* Maroon & Gold Stole (Dupatta) */}
      <path
        d="M236 194C244 242 260 288 292 346L318 334C292 282 278 238 274 192L236 194Z"
        fill="#7A182E"
        stroke="#E5C76B"
        strokeWidth="1.3"
      />
      {/* Groom Neck & Head */}
      <rect x="252" y="166" width="22" height="26" rx="10" fill="#E3B390" />
      <path d="M242 142C242 124 252 114 264 114C276 114 286 124 286 142C286 160 276 172 264 172C252 172 242 160 242 142Z" fill="#E8BA97" />
      {/* Groom Beard & Facial Features */}
      <path d="M244 148C246 162 254 171 264 171C274 171 282 162 284 148C279 156 272 161 264 161C256 161 249 156 244 148Z" fill="#2A1B1E" opacity="0.82" />
      <path d="M254 139C256 137.5 258 137.5 260 139" stroke="#2A1B1E" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M269 139C271 137.5 273 137.5 275 139" stroke="#2A1B1E" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M258 153C261 155 267 155 270 153" stroke="#6B1D2F" strokeWidth="1.4" strokeLinecap="round" />

      {/* Groom Royal Safa (Turban) & Kalgi */}
      <path
        d="M236 133C236 112 249 101 266 101C282 101 293 113 292 132C282 126 254 126 236 133Z"
        fill="#F4E7CF"
        stroke="#C59B27"
        strokeWidth="1.8"
      />
      <path d="M240 120C256 112 276 114 290 124" stroke="#7A182E" strokeWidth="2.5" strokeLinecap="round" />
      {/* Gold Kalgi Feather */}
      <path d="M266 102C264 91 271 81 280 78C277 88 274 96 268 103Z" fill="url(#goldGrad)" />
      <circle cx="266" cy="105" r="4" fill="#9E1B32" stroke="#F3DC8D" strokeWidth="1.2" />

      {/* Groom Pearl Mala (Necklace) */}
      <path d="M245 194C254 218 274 218 283 194" stroke="#FAF5EB" strokeWidth="3.2" strokeDasharray="3 3" strokeLinecap="round" />

      {/* ================= BRIDE (Left Side) ================= */}
      {/* Bride Bridal Veil & Dupatta Drape */}
      <path
        d="M116 144C96 188 86 276 92 438H206L194 218C186 184 176 154 156 136Z"
        fill="#7A1429"
        stroke="#E5C76B"
        strokeWidth="1.4"
      />
      {/* Bride Lehenga Skirt & Blouse */}
      <path
        d="M118 232C125 210 140 202 156 202C173 202 187 212 194 234L224 438H96L118 232Z"
        fill="url(#lehengaGrad)"
        stroke="#E5C76B"
        strokeWidth="1.6"
      />
      {/* Embroidered Gold Zari Hem & Diagonal Florals on Lehenga */}
      <path d="M104 416H220" stroke="url(#goldGrad)" strokeWidth="4" />
      <path d="M108 398H216" stroke="#E5C76B" strokeWidth="1.2" strokeDasharray="4 4" />
      <path d="M124 275C148 288 175 288 198 275" stroke="#E5C76B" strokeWidth="1.3" strokeDasharray="3 5" opacity="0.85" />
      <path d="M116 335C146 350 182 350 208 335" stroke="#E5C76B" strokeWidth="1.3" strokeDasharray="3 5" opacity="0.85" />

      {/* Bride Head & Hair */}
      <rect x="145" y="176" width="18" height="24" rx="8" fill="#E8BA97" />
      <circle cx="154" cy="154" r="21" fill="#ECC09E" />
      {/* Hair & Maang Tikka */}
      <path d="M133 152C133 137 142 128 154 128C166 128 175 137 175 152C169 142 162 138 154 138C146 138 139 142 133 152Z" fill="#231417" />
      <path d="M154 130V141" stroke="#F3DC8D" strokeWidth="1.5" />
      <circle cx="154" cy="142" r="2.8" fill="#C59B27" />
      {/* Delicate Bridal Veil Border over Head */}
      <path d="M126 156C128 130 140 120 154 120C168 120 180 130 182 156" stroke="url(#goldGrad)" strokeWidth="2.5" fill="none" />
      {/* Bride Features */}
      <path d="M144 152C146 150.5 148 150.5 150 152" stroke="#2A1B1E" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M158 152C160 150.5 162 150.5 164 152" stroke="#2A1B1E" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M149 163C152 165.5 156 165.5 159 163" stroke="#9E1B32" strokeWidth="1.5" strokeLinecap="round" />
      {/* Gold Choker & Haar */}
      <path d="M141 197C148 212 160 212 167 197" stroke="url(#goldGrad)" strokeWidth="3" strokeLinecap="round" />
      <path d="M136 205C146 226 162 226 172 205" stroke="#F3DC8D" strokeWidth="1.5" strokeDasharray="2 3" />

      {/* ================= JOINED MEHENDI HANDS & KALIRE ================= */}
      {/* Bride's Arm extending to hold Groom's Arm */}
      <path
        d="M174 234C192 252 206 258 228 256"
        stroke="#ECC09E"
        strokeWidth="12"
        strokeLinecap="round"
      />
      {/* Red & Gold Bridal Chooda Bangles */}
      <g strokeLinecap="round">
        <line x1="196" y1="247" x2="196" y2="262" stroke="#C59B27" strokeWidth="3" />
        <line x1="201" y1="248" x2="201" y2="263" stroke="#B91C1C" strokeWidth="3.5" />
        <line x1="206" y1="248" x2="206" y2="263" stroke="#15803D" strokeWidth="2.5" />
        <line x1="211" y1="248" x2="211" y2="263" stroke="#B91C1C" strokeWidth="3.5" />
        <line x1="216" y1="248" x2="216" y2="263" stroke="#C59B27" strokeWidth="3" />
      </g>
      {/* Hanging Gold Kalire */}
      <path d="M206 263V282" stroke="#E5C76B" strokeWidth="1.4" />
      <path d="M198 282C202 276 210 276 214 282H198Z" fill="url(#goldGrad)" />
      <line x1="200" y1="283" x2="198" y2="296" stroke="#E5C76B" strokeWidth="1.1" />
      <line x1="206" y1="283" x2="206" y2="300" stroke="#E5C76B" strokeWidth="1.1" />
      <line x1="212" y1="283" x2="214" y2="296" stroke="#E5C76B" strokeWidth="1.1" />
      <circle cx="198" cy="298" r="2" fill="#F3DC8D" />
      <circle cx="206" cy="302" r="2.2" fill="#F3DC8D" />
      <circle cx="214" cy="298" r="2" fill="#F3DC8D" />

      {/* Groom's Sleeve & Hand gently supporting Bride's Hand */}
      <path
        d="M294 236C276 262 258 272 230 264"
        stroke="#EFE3CE"
        strokeWidth="16"
        strokeLinecap="round"
      />
      <circle cx="226" cy="257" r="7" fill="#E8BA97" />
      {/* Mehndi Detail & Engagement Ring */}
      <circle cx="227" cy="255" r="2.2" fill="#F3DC8D" stroke="#9A7214" strokeWidth="0.8" />
      <path d="M219 256C222 254 224 258 227 256" stroke="#7A2416" strokeWidth="1" opacity="0.7" />

      {/* Festive Varmala (Floral Garlands) */}
      <path
        d="M140 202C148 232 162 232 170 202"
        stroke="#F4C2C2"
        strokeWidth="4.5"
        strokeDasharray="4 3"
        strokeLinecap="round"
      />
      <path
        d="M244 196C254 234 274 234 284 196"
        stroke="#F4C2C2"
        strokeWidth="4.5"
        strokeDasharray="4 3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function WardrobeOutfitSvg({ type }: { type: 'haldi' | 'sangeet' | 'tilak' | 'baarat' }) {
  if (type === 'haldi') {
    return (
      <svg viewBox="0 0 110 72" fill="none" className="w-24 h-16 shrink-0" aria-hidden="true">
        {/* Lavender Kurta */}
        <path d="M22 14L14 22V44H19V58H33V44H38V22L30 14H22Z" fill="#C8A2C8" stroke="#6B1D2F" strokeWidth="1.2" />
        {/* Pastel Pink Lehenga */}
        <path d="M51 15L46 27H64L59 15H51Z" fill="#F4C2C2" stroke="#6B1D2F" strokeWidth="1.2" />
        <path d="M46 29L39 60H71L64 29H46Z" fill="#F4C2C2" stroke="#6B1D2F" strokeWidth="1.2" />
        {/* Sky Blue Kurta */}
        <path d="M80 14L72 22V44H77V58H91V44H96V22L88 14H80Z" fill="#87CEEB" stroke="#6B1D2F" strokeWidth="1.2" />
      </svg>
    );
  }
  if (type === 'sangeet') {
    return (
      <svg viewBox="0 0 96 72" fill="none" className="w-24 h-16 shrink-0" aria-hidden="true">
        {/* Midnight Tuxedo */}
        <path d="M24 14L14 22V48H20V62H38V48H44V22L34 14H24Z" fill="#1E3A8A" stroke="#C59B27" strokeWidth="1.2" />
        <path d="M25 14L29 27L33 14" fill="#FDFBF7" />
        <path d="M26 17L29 19L32 17" stroke="#9F1239" strokeWidth="1.8" />
        {/* Cocktail Gown */}
        <path d="M64 15L58 29H74L68 15H64Z" fill="#9F1239" stroke="#C59B27" strokeWidth="1.2" />
        <path d="M58 29C53 42 50 53 48 62H84C82 53 79 42 74 29H58Z" fill="#9F1239" stroke="#C59B27" strokeWidth="1.2" />
      </svg>
    );
  }
  if (type === 'tilak') {
    return (
      <svg viewBox="0 0 96 72" fill="none" className="w-24 h-16 shrink-0" aria-hidden="true">
        {/* Peacock Teal Kurta */}
        <path d="M24 14L15 22V48H20V62H38V48H43V22L34 14H24Z" fill="#0F766E" stroke="#C59B27" strokeWidth="1.2" />
        <line x1="29" y1="15" x2="29" y2="30" stroke="#E5C76B" strokeWidth="1.4" />
        {/* Coral Ethnic Salwar Suit */}
        <path d="M61 15L53 23V43H58V60H74V43H79V23L71 15H61Z" fill="#E11D48" stroke="#C59B27" strokeWidth="1.2" />
        <path d="M56 18L76 46" stroke="#FEF3C7" strokeWidth="2.4" strokeLinecap="round" opacity="0.85" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 96 72" fill="none" className="w-24 h-16 shrink-0" aria-hidden="true">
      {/* Royal Sherwani */}
      <path d="M24 14L14 22V50H20V62H38V50H44V22L34 14H24Z" fill="#6B1D2F" stroke="#C59B27" strokeWidth="1.4" />
      <path d="M21 16L39 46" stroke="#C59B27" strokeWidth="2.5" strokeLinecap="round" />
      {/* Grand Bridal Lehenga */}
      <path d="M61 15L56 27H74L69 15H61Z" fill="#881337" stroke="#C59B27" strokeWidth="1.3" />
      <path d="M56 28L46 62H84L74 28H56Z" fill="#881337" stroke="#C59B27" strokeWidth="1.3" />
      <line x1="48" y1="56" x2="82" y2="56" stroke="#E5C76B" strokeWidth="2.2" />
    </svg>
  );
}
