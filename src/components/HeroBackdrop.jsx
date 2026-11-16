// Decorative background for the home hero: soft glows, a fading grid, orbit rings,
// a ribbon wave echoing the logo's band, and four-point sparkles echoing its star.

const STAR = 'M12 0C12.8 7.2 16.8 11.2 24 12C16.8 12.8 12.8 16.8 12 24C11.2 16.8 7.2 12.8 0 12C7.2 11.2 11.2 7.2 12 0Z'

// left/top in %, size in px, delay in s
const sparkles = [
  { left: 12, top: 22, size: 18, delay: 0 },
  { left: 85, top: 18, size: 26, delay: 1.2 },
  { left: 92, top: 58, size: 12, delay: 2.4 },
  { left: 7, top: 66, size: 14, delay: 0.8 },
  { left: 24, top: 84, size: 10, delay: 3 },
  { left: 72, top: 82, size: 16, delay: 1.8 },
  { left: 60, top: 9, size: 10, delay: 2.1 },
]

export default function HeroBackdrop() {
  return (
    <div className="hero-bg" aria-hidden="true">
      <div className="hero-bg__glow hero-bg__glow--blue" />
      <div className="hero-bg__glow hero-bg__glow--cyan" />
      <div className="hero-bg__grid" />

      <svg className="hero-bg__art" viewBox="0 0 1440 760" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="hb-orbit" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#4f46ff" stopOpacity="0" />
            <stop offset="0.45" stopColor="#7f8cff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#22e3e6" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="hb-ribbon" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#3b3dff" />
            <stop offset="0.55" stopColor="#2f7cf0" />
            <stop offset="1" stopColor="#22e3e6" />
          </linearGradient>
        </defs>

        <g className="hero-bg__orbits">
          <ellipse cx="720" cy="360" rx="610" ry="190" transform="rotate(-10 720 360)" fill="none" stroke="url(#hb-orbit)" strokeWidth="1.2" />
          <ellipse cx="720" cy="360" rx="470" ry="138" transform="rotate(7 720 360)" fill="none" stroke="url(#hb-orbit)" strokeWidth="1" />
          <ellipse cx="720" cy="360" rx="760" ry="250" transform="rotate(-4 720 360)" fill="none" stroke="url(#hb-orbit)" strokeWidth="0.8" strokeDasharray="2 10" />
          <circle cx="1180" cy="262" r="4" fill="#22e3e6" />
          <circle cx="262" cy="452" r="3" fill="#8f9bff" />
          <circle cx="1235" cy="470" r="2.5" fill="#8f9bff" />
        </g>

        <g className="hero-bg__ribbon">
          <path
            d="M-60 695 C 220 575, 420 790, 720 695 S 1180 555, 1500 655"
            fill="none"
            stroke="url(#hb-ribbon)"
            strokeWidth="70"
            strokeLinecap="round"
            opacity="0.13"
          />
          <path
            d="M-60 723 C 240 615, 430 815, 730 723 S 1190 595, 1500 695"
            fill="none"
            stroke="url(#hb-ribbon)"
            strokeWidth="1.5"
            opacity="0.5"
          />
          <path
            d="M-60 665 C 210 545, 410 760, 710 667 S 1170 525, 1500 621"
            fill="none"
            stroke="url(#hb-ribbon)"
            strokeWidth="1"
            opacity="0.3"
          />
        </g>
      </svg>

      {sparkles.map((s, i) => (
        <svg
          key={i}
          className="hero-bg__sparkle"
          viewBox="0 0 24 24"
          width={s.size}
          height={s.size}
          style={{ left: `${s.left}%`, top: `${s.top}%`, animationDelay: `${s.delay}s` }}
        >
          <path d={STAR} fill="currentColor" />
        </svg>
      ))}
    </div>
  )
}
