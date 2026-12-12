import React from 'react';

export function SplitHeartLogo({className = 'w-9 h-9'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 48 44"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <g transform="rotate(-12 24 22)">
        {/* Left half (blue) */}
        <path
          d="M24 39.5C24 39.5 6 28.5 6 15.5C6 9.5 10.7 5 16.2 5C19.8 5 22.6 6.9 24 9.5V39.5Z"
          fill="#2B559B"
        />
        {/* Right half (warm golden yellow) */}
        <path
          d="M24 9.5C25.4 6.9 28.2 5 31.8 5C37.3 5 42 9.5 42 15.5C42 28.5 24 39.5 24 39.5V9.5Z"
          fill="#FCD35C"
        />
      </g>
    </svg>
  );
}

export function BeraniWordmark({compact = false}: {compact?: boolean}) {
  return (
    <div className={`flex flex-col items-center select-none ${compact ? 'scale-90 origin-left' : ''}`}>
      <div className="relative flex items-center justify-center">
        <svg
          viewBox="0 0 210 66"
          className={compact ? 'w-36 h-11' : 'w-44 sm:w-48 h-14'}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="BERANI"
        >
          <defs>
            <path id="berani-arc" d="M 18 48 Q 105 28 192 48" />
          </defs>
          {/* Soft golden swoosh under BERANI */}
          <path
            d="M 38 56 Q 108 42 178 52"
            stroke="#FDE08B"
            strokeWidth="5.5"
            strokeLinecap="round"
            opacity="0.85"
          />
          {/* Arched bold rounded BERANI text */}
          <text
            fill="#285094"
            fontFamily="Fredoka, Plus Jakarta Sans, sans-serif"
            fontSize="36"
            fontWeight="700"
            letterSpacing="1.5"
          >
            <textPath href="#berani-arc" startOffset="50%" textAnchor="middle">
              BERANI
            </textPath>
          </text>
          {/* Small tilted golden heart top-right */}
          <g transform="translate(182, 7) rotate(14)">
            <path
              d="M10 17.5C10 17.5 1.5 12 1.5 6.2C1.5 3.4 3.7 1.2 6.3 1.2C8 1.2 9.4 2.1 10 3.4C10.6 2.1 12 1.2 13.7 1.2C16.3 1.2 18.5 3.4 18.5 6.2C18.5 12 10 17.5 10 17.5Z"
              fill="#FCD35C"
            />
          </g>
        </svg>
      </div>
      <div className="flex items-center gap-1 -mt-1 text-[13px] sm:text-sm font-medium text-[#203B6E] tracking-tight">
        <span>Ada untuk kamu</span>
        <svg
          viewBox="0 0 18 16"
          className="w-3.5 h-3.5 inline-block"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M9 14.2C9 14.2 2 9.7 2 5.1C2 2.9 3.7 1.3 5.8 1.3C7.2 1.3 8.4 2.1 9 3.2C9.6 2.1 10.8 1.3 12.2 1.3C14.3 1.3 16 2.9 16 5.1C16 9.7 9 14.2 9 14.2Z"
            stroke="#203B6E"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

export function HeroHuggingHeartIllustration({className = ''}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 420 225"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Ilustrasi seseorang memeluk hati kuning dengan tenang"
    >
      {/* Soft sky-blue pastel clouds backdrop */}
      <path
        d="M0 165 C25 110, 75 95, 118 122 C135 90, 178 82, 215 95 C250 75, 305 88, 328 118 C362 96, 402 108, 420 140 L420 225 L0 225 Z"
        fill="#DCE8FA"
      />
      <path
        d="M0 180 C38 145, 86 140, 122 162 C158 135, 222 130, 265 152 C308 128, 372 135, 420 168 L420 225 L0 225 Z"
        fill="#E9F1FC"
        opacity="0.7"
      />
      {/* Soft warm yellow hills on left and right */}
      <path
        d="M0 190 C32 165, 82 168, 118 196 C140 212, 156 220, 170 225 L0 225 Z"
        fill="#FDEAB4"
      />
      <path
        d="M275 225 C305 190, 360 168, 420 175 L420 225 Z"
        fill="#FDEAB4"
      />

      {/* Radiating golden burst lines upper right */}
      <g stroke="#FCD35C" strokeWidth="5.5" strokeLinecap="round">
        <line x1="286" y1="68" x2="296" y2="42" />
        <line x1="303" y1="80" x2="326" y2="58" />
        <line x1="312" y1="98" x2="334" y2="90" />
      </g>

      {/* Hand-drawn navy outlined heart left */}
      <g transform="translate(82, 92) rotate(-18)">
        <path
          d="M15 26 C15 26 2 17.5 2 9 C2 4.8 5.2 1.8 9 1.8 C11.6 1.8 13.8 3.2 15 5.4 C16.2 3.2 18.4 1.8 21 1.8 C24.8 1.8 28 4.8 28 9 C28 17.5 15 26 15 26 Z"
          stroke="#203B6E"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Hand-drawn navy outlined heart right */}
      <g transform="translate(335, 134) rotate(14)">
        <path
          d="M12 20.5 C12 20.5 2 13.8 2 7.2 C2 3.9 4.5 1.5 7.5 1.5 C9.5 1.5 11.1 2.6 12 4.3 C12.9 2.6 14.5 1.5 16.5 1.5 C19.5 1.5 22 3.9 22 7.2 C22 13.8 12 20.5 12 20.5 Z"
          stroke="#203B6E"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* Back dark brown wavy hair */}
      <path
        d="M155 82 C136 105, 136 138, 122 156 C112 169, 102 185, 118 206 C132 222, 165 224, 210 224 C258 224, 294 220, 304 202 C314 184, 300 165, 290 148 C278 128, 280 96, 260 72 C240 48, 178 48, 155 82 Z"
        fill="#4A3430"
      />
      {/* Subtle hair highlights */}
      <path
        d="M142 152 C134 166, 130 182, 138 195"
        stroke="#634842"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M276 146 C285 162, 290 178, 282 192"
        stroke="#634842"
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Soft blue sweater / shoulders */}
      <path
        d="M132 215 C132 180, 155 154, 186 150 L238 150 C272 154, 294 182, 292 218 L132 215 Z"
        fill="#C3D8F6"
      />
      {/* Left sleeve hugging */}
      <path
        d="M136 205 C132 178, 152 162, 175 168 C192 173, 200 190, 200 205"
        fill="#C3D8F6"
        stroke="#A5C1EB"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Right sleeve hugging */}
      <path
        d="M288 206 C292 178, 272 162, 248 168 C230 173, 224 190, 224 205"
        fill="#C3D8F6"
        stroke="#A5C1EB"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Neck & Ears */}
      <rect x="200" y="132" width="24" height="24" rx="10" fill="#F6C5A7" />
      <circle cx="171" cy="109" r="8.5" fill="#FAD2B8" />
      <path d="M170 106 C168 108, 168 111, 171 112" stroke="#DFA688" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="253" cy="109" r="8.5" fill="#FAD2B8" />
      <path d="M254 106 C256 108, 256 111, 253 112" stroke="#DFA688" strokeWidth="1.6" strokeLinecap="round" />

      {/* Face */}
      <path
        d="M172 98 C172 72, 252 72, 252 98 C252 128, 234 142, 212 142 C190 142, 172 128, 172 98 Z"
        fill="#FAD2B8"
      />

      {/* Rosy cheeks */}
      <ellipse cx="187" cy="116" rx="8.5" ry="5.5" fill="#F49D8E" opacity="0.65" />
      <ellipse cx="237" cy="116" rx="8.5" ry="5.5" fill="#F49D8E" opacity="0.65" />

      {/* Eyebrows */}
      <path
        d="M185 95 C190 91, 198 91, 202 94"
        stroke="#3D2925"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M222 94 C226 91, 234 91, 239 95"
        stroke="#3D2925"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Peaceful closed eyes */}
      <path
        d="M187 105 C191 110, 198 110, 202 105"
        stroke="#2E201D"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <path
        d="M222 105 C226 110, 233 110, 237 105"
        stroke="#2E201D"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Gentle nose & happy smile */}
      <path
        d="M211 111 C213 113, 213 116, 210 117"
        stroke="#DC9F80"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M204 124 C209 128, 216 128, 220 124"
        stroke="#3D2925"
        strokeWidth="2.3"
        strokeLinecap="round"
      />

      {/* Front hair / parted bangs */}
      <path
        d="M168 102 C166 76, 184 58, 212 58 C240 58, 258 76, 256 102 C252 88, 240 78, 222 76 C214 86, 202 90, 190 82 C180 86, 173 94, 168 102 Z"
        fill="#4A3430"
      />
      <path
        d="M196 63 C206 60, 220 60, 230 64"
        stroke="#634842"
        strokeWidth="3"
        strokeLinecap="round"
      />

      {/* Plump golden yellow heart held close */}
      <g>
        <path
          d="M216 218 C216 218 164 196 164 162 C164 143 179 130 196 130 C206 130 214 136 218 143 C223 135 231 129 242 129 C259 129 273 142 273 161 C273 195 216 218 216 218 Z"
          fill="#FCD35C"
        />
        {/* Soft highlight on heart top-left */}
        <path
          d="M177 156 C177 146, 185 139, 194 139"
          stroke="#FEE596"
          strokeWidth="5"
          strokeLinecap="round"
          opacity="0.8"
        />
        {/* Soft warm shading on bottom right of heart */}
        <path
          d="M216 215 C242 203, 267 184, 268 160 C268 175, 250 198, 216 215 Z"
          fill="#F3B73E"
          opacity="0.45"
        />
      </g>

      {/* Left hand cradling the heart */}
      <g>
        <path
          d="M158 192 C163 185, 174 185, 182 190 C188 194, 192 203, 188 211 C182 217, 168 216, 160 208 C155 203, 155 196, 158 192 Z"
          fill="#FAD2B8"
        />
        <path d="M174 191 L182 195" stroke="#DDA385" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M172 197 L183 201" stroke="#DDA385" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M172 203 L182 206" stroke="#DDA385" strokeWidth="1.6" strokeLinecap="round" />
      </g>

      {/* Right hand cradling the heart */}
      <g>
        <path
          d="M270 192 C265 185, 254 185, 246 190 C240 194, 236 203, 240 211 C246 217, 260 216, 268 208 C273 203, 273 196, 270 192 Z"
          fill="#FAD2B8"
        />
        <path d="M254 191 L246 195" stroke="#DDA385" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M256 197 L245 201" stroke="#DDA385" strokeWidth="1.6" strokeLinecap="round" />
        <path d="M256 203 L246 206" stroke="#DDA385" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </svg>
  );
}

export function BookIcon({className = 'w-12 h-11'}: {className?: string}) {
  return (
    <svg viewBox="0 0 64 52" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {/* Blue outer book cover */}
      <path
        d="M6 12 C6 10, 8 9, 10 9 L28 12 L32 14 L36 12 L54 9 C56 9, 58 10, 58 12 L58 43 C58 45, 56 46, 54 46 L34 43 L32 45 L30 43 L10 46 C8 46, 6 45, 6 43 Z"
        fill="#FFFFFF"
        stroke="#274E92"
        strokeWidth="2.6"
        strokeLinejoin="round"
      />
      {/* Left & right bottom cover rim */}
      <path d="M8 44 L30 41 L32 43 L34 41 L56 44" stroke="#3660A8" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      {/* Center spine */}
      <path d="M32 14 V43" stroke="#274E92" strokeWidth="2.4" strokeLinecap="round" />
      {/* Page lines left */}
      <line x1="14" y1="19" x2="25" y2="21" stroke="#274E92" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="14" y1="26" x2="25" y2="28" stroke="#F7C547" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="14" y1="33" x2="25" y2="35" stroke="#274E92" strokeWidth="2.4" strokeLinecap="round" />
      {/* Page lines right */}
      <line x1="39" y1="21" x2="50" y2="19" stroke="#F7C547" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="39" y1="28" x2="50" y2="26" stroke="#F7C547" strokeWidth="2.6" strokeLinecap="round" />
      <line x1="39" y1="35" x2="50" y2="33" stroke="#274E92" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}

export function ChatBubbleIcon({className = 'w-12 h-11'}: {className?: string}) {
  return (
    <svg viewBox="0 0 64 54" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path
        d="M32 7 C17 7, 7 15.5, 7 26.5 C7 32.5, 10.2 37.8, 15.5 41.4 L12 49 L22.2 44.6 C25.3 45.5, 28.6 46, 32 46 C47 46, 57 37.5, 57 26.5 C57 15.5, 47 7, 32 7 Z"
        fill="#355FA5"
      />
      <circle cx="22" cy="26.5" r="3" fill="#FFFFFF" />
      <circle cx="32" cy="26.5" r="3" fill="#FFFFFF" />
      <circle cx="42" cy="26.5" r="3" fill="#FFFFFF" />
    </svg>
  );
}

export function LifebuoyIcon({className = 'w-12 h-12'}: {className?: string}) {
  return (
    <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      {/* Main white ring */}
      <circle cx="30" cy="30" r="22" fill="#FFFFFF" stroke="#244886" strokeWidth="2.5" />
      {/* 4 alternating blue & yellow segments on the ring */}
      {/* Top arc (blue) */}
      <path
        d="M17 12.2 A22 22 0 0 1 43 12.2 L38 19.6 A13 13 0 0 0 22 19.6 Z"
        fill="#355FA5"
        stroke="#244886"
        strokeWidth="2"
      />
      {/* Bottom arc (blue) */}
      <path
        d="M43 47.8 A22 22 0 0 1 17 47.8 L22 40.4 A13 13 0 0 0 38 40.4 Z"
        fill="#355FA5"
        stroke="#244886"
        strokeWidth="2"
      />
      {/* 4 diagonal yellow straps */}
      <path d="M13 17 L20 22.5 L22.5 19.5 L16 13.5 Z" fill="#FCD35C" stroke="#244886" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M47 17 L40 22.5 L37.5 19.5 L44 13.5 Z" fill="#FCD35C" stroke="#244886" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M13 43 L20 37.5 L22.5 40.5 L16 46.5 Z" fill="#FCD35C" stroke="#244886" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M47 43 L40 37.5 L37.5 40.5 L44 46.5 Z" fill="#FCD35C" stroke="#244886" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Inner hole */}
      <circle cx="30" cy="30" r="12.5" fill="#FDF2D4" stroke="#244886" strokeWidth="2.5" />
    </svg>
  );
}

export function StarCardIcon({className = 'w-12 h-12'}: {className?: string}) {
  return (
    <svg viewBox="0 0 60 60" fill="none" xmlns="http://www.w3.org/2000/svg" className={className} aria-hidden="true">
      <path
        d="M30 8.5 L36.1 20.9 C36.4 21.6, 37.1 22.1, 37.8 22.2 L51.5 24.2 C53.1 24.4, 53.7 26.3, 52.6 27.4 L42.7 37.1 C42.1 37.6, 41.9 38.4, 42 39.2 L44.3 52.8 C44.6 54.4, 42.9 55.6, 41.5 54.8 L29.3 48.4 C28.6 48, 27.8 48, 27.1 48.4 L14.9 54.8 C13.5 55.6, 11.8 54.4, 12.1 52.8 L14.4 39.2 C14.5 38.4, 14.3 37.6, 13.7 37.1 L3.8 27.4 C2.7 26.3, 3.3 24.4, 4.9 24.2 L18.6 22.2 C19.3 22.1, 20 21.6, 20.3 20.9 L26.4 8.5 C27.1 7.1, 29.3 7.1, 30 8.5 Z"
        fill="#FCD35C"
        stroke="#244886"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SproutThumbnail({className = 'w-24 h-16'}: {className?: string}) {
  return (
    <svg
      viewBox="0 0 112 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect width="112" height="72" rx="12" fill="#FDEEC6" />
      {/* Soft warm hill silhouettes */}
      <path d="M0 54 C22 42, 46 46, 68 56 C86 44, 100 45, 112 52 L112 72 L0 72 Z" fill="#F9DF9F" />
      {/* Soil mound */}
      <path
        d="M24 62 C32 48, 44 45, 56 45 C68 45, 80 48, 88 62 Z"
        fill="#8A613A"
      />
      <path
        d="M28 62 C36 53, 46 50, 56 50 C66 50, 76 53, 84 62 Z"
        fill="#75502E"
        opacity="0.45"
      />
      {/* Stem */}
      <path d="M56 50 L56 26" stroke="#5A8B48" strokeWidth="3.5" strokeLinecap="round" />
      {/* Left leaf */}
      <path
        d="M56 29 C46 29, 34 22, 34 14 C44 12, 54 18, 56 29 Z"
        fill="#79AD59"
      />
      <path d="M54 27 C47 24, 42 20, 39 17" stroke="#5A8B48" strokeWidth="1.5" strokeLinecap="round" />
      {/* Right leaf */}
      <path
        d="M56 29 C66 29, 78 22, 78 14 C68 12, 58 18, 56 29 Z"
        fill="#669B49"
      />
      <path d="M58 27 C65 24, 70 20, 73 17" stroke="#4D7C36" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
