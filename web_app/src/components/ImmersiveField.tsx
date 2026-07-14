export function ImmersiveField() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10">
      <div className="hero-field-glow absolute left-1/2 top-1/2 h-[20rem] w-[20rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(241,205,162,0.34)_0%,rgba(241,205,162,0.12)_30%,rgba(241,205,162,0.03)_54%,transparent_74%)] blur-2xl" />
      <div className="hero-field-glow absolute left-[58%] top-[40%] h-[12rem] w-[12rem] rounded-full bg-[radial-gradient(circle,rgba(180,206,195,0.26)_0%,rgba(180,206,195,0.05)_55%,transparent_75%)] blur-3xl [animation-delay:-2s]" />

      <svg
        viewBox="0 0 600 600"
        className="absolute inset-[-8%] h-[116%] w-[116%] text-primary/60"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="focus-path" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(73,101,83,0.05)" />
            <stop offset="38%" stopColor="rgba(237,199,153,0.7)" />
            <stop offset="100%" stopColor="rgba(89,96,96,0.06)" />
          </linearGradient>
          <linearGradient id="focus-path-soft" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="rgba(89,96,96,0.05)" />
            <stop offset="55%" stopColor="rgba(198,214,206,0.44)" />
            <stop offset="100%" stopColor="rgba(241,205,162,0.35)" />
          </linearGradient>
        </defs>

        <path
          d="M144 416C194 365 220 320 238 272C257 221 292 175 355 138"
          className="hero-field-line"
          stroke="url(#focus-path)"
        />
        <path
          d="M178 468C232 398 262 350 278 297C295 240 328 188 396 129"
          className="hero-field-line hero-field-line--soft"
          stroke="url(#focus-path-soft)"
        />
        <path
          d="M122 342C182 305 217 255 240 206C264 155 302 122 374 98"
          className="hero-field-line hero-field-line--soft [animation-delay:-4s]"
          stroke="url(#focus-path-soft)"
        />
        <path
          d="M338 484C321 416 330 344 366 278C393 229 430 191 470 152"
          className="hero-field-line [animation-delay:-2s]"
          stroke="url(#focus-path)"
        />
        <path
          d="M245 482C262 430 285 392 321 350C362 302 416 251 471 223"
          className="hero-field-line hero-field-line--soft [animation-delay:-6s]"
          stroke="url(#focus-path-soft)"
        />
      </svg>
    </div>
  );
}
