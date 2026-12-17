const stars = [
  [54, 62, 2], [112, 114, 1], [168, 45, 1], [226, 88, 2], [302, 39, 1],
  [356, 123, 1], [418, 68, 2], [478, 30, 1], [536, 102, 1], [604, 48, 2],
  [668, 88, 1], [726, 34, 1], [786, 118, 2], [846, 61, 1], [916, 93, 1],
  [978, 42, 2], [1042, 112, 1], [1104, 65, 2], [1160, 30, 1],
];

export default function BlogScene({ postCount }: { postCount: number }) {
  return (
    <section className="world-stage" aria-label="Padrosum'un yazı dünyası">
      <svg
        className="world-art"
        viewBox="0 0 1200 360"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label="Yıldızlı gecede Göbeklitepe taşları, kitaplık ve yazılar arasında yürüyen küçük bir gezgin"
      >
        <defs>
          <linearGradient id="night" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#0d0b0a" />
            <stop offset="1" stopColor="#19120f" />
          </linearGradient>
          <linearGradient id="path" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#211a16" />
            <stop offset="0.5" stopColor="#34271f" />
            <stop offset="1" stopColor="#211a16" />
          </linearGradient>
        </defs>

        <rect width="1200" height="360" fill="url(#night)" />

        <g fill="#f2ede6">
          {stars.map(([x, y, size], index) => (
            <rect
              key={`${x}-${y}`}
              className={index % 4 === 0 ? "scene-star" : undefined}
              x={x}
              y={y}
              width={size}
              height={size}
              opacity={index % 3 === 0 ? 0.8 : 0.4}
              style={{ animationDelay: `${(index % 5) * -0.7}s` }}
            />
          ))}
        </g>

        <g className="scene-moon" fill="#f2c14e">
          <path d="M1030 54h34v6h12v12h6v32h-6v12h-12v6h-34v-6h-12v-12h-6V72h6V60h12z" opacity="0.9" />
          <path d="M1040 54h-10v6h-12v12h-6v32h6v12h12v6h10v-6h-6v-12h-6V72h6V60h6z" fill="#0d0b0a" opacity="0.75" />
        </g>

        <path d="M0 232 116 152l68 42 98-80 104 104 94-62 96 66 108-92 104 88 86-48 126 70 100-46v118H0z" fill="#14110f" />
        <path d="m0 266 142-70 104 56 138-48 112 64 132-44 102 38 132-62 128 64 110-38 120 52v62H0z" fill="#1b1613" />

        <g opacity="0.65" fill="#3b3028">
          <rect x="78" y="226" width="8" height="62" />
          <rect x="62" y="220" width="40" height="10" />
          <rect x="1092" y="218" width="8" height="70" />
          <rect x="1076" y="212" width="40" height="10" />
          <rect x="102" y="254" width="28" height="34" />
          <rect x="1050" y="250" width="26" height="38" />
        </g>

        <rect y="282" width="1200" height="78" fill="#161311" />
        <rect y="282" width="1200" height="3" fill="#3b3028" />
        <path d="M0 330 280 302h640l280 28v30H0z" fill="url(#path)" />

        {/* Göbeklitepe durağı */}
        <g>
          <rect x="252" y="278" width="86" height="4" fill="#e5484d" opacity="0.16" />
          <rect x="281" y="198" width="25" height="84" fill="#857760" />
          <rect x="281" y="198" width="17" height="84" fill="#b3a38a" />
          <rect x="259" y="178" width="69" height="25" fill="#c2b297" />
          <rect x="259" y="199" width="69" height="4" fill="#857760" />
          <rect x="285" y="222" width="17" height="3" fill="#7b6d58" />
          <rect x="285" y="225" width="3" height="18" fill="#7b6d58" />
          <rect x="285" y="252" width="17" height="4" fill="#7b6d58" />
          <text x="294" y="166" textAnchor="middle" fill="#b9b0a5" fontSize="12" fontFamily="ui-monospace, monospace">felsefe</text>
        </g>

        {/* Kitaplık durağı */}
        <g>
          <rect x="818" y="278" width="118" height="4" fill="#f2c14e" opacity="0.13" />
          <rect x="837" y="202" width="82" height="80" fill="#4a3220" />
          <rect x="843" y="208" width="70" height="28" fill="#171210" />
          <rect x="843" y="244" width="70" height="28" fill="#171210" />
          <rect x="847" y="214" width="8" height="20" fill="#e5484d" />
          <rect x="857" y="211" width="7" height="23" fill="#b3a38a" />
          <rect x="866" y="216" width="10" height="18" fill="#3d5b8c" />
          <rect x="878" y="210" width="6" height="24" fill="#f2c14e" />
          <rect x="886" y="214" width="9" height="20" fill="#6b4a2e" />
          <rect x="897" y="212" width="10" height="22" fill="#b9b0a5" />
          <rect x="849" y="250" width="9" height="20" fill="#3d5b8c" />
          <rect x="860" y="254" width="8" height="16" fill="#e5484d" />
          <rect x="870" y="248" width="7" height="22" fill="#b3a38a" />
          <rect x="879" y="252" width="12" height="18" fill="#6b4a2e" />
          <rect x="893" y="247" width="7" height="23" fill="#f2c14e" />
          <rect x="837" y="235" width="82" height="7" fill="#6b4a2e" />
          <rect x="831" y="197" width="94" height="7" fill="#6b4a2e" />
          <text x="878" y="185" textAnchor="middle" fill="#b9b0a5" fontSize="12" fontFamily="ui-monospace, monospace">şiir ve notlar</text>
        </g>

        {/* Fikir parıltıları */}
        <g fill="#f2c14e">
          <path className="scene-thought" d="m449 180 6 6-6 6-6-6z" />
          <path className="scene-thought" style={{ animationDelay: "-1.4s" }} d="m716 138 5 5-5 5-5-5z" />
          <path className="scene-thought" style={{ animationDelay: "-2.8s" }} d="m760 224 4 4-4 4-4-4z" />
        </g>

        {/* Gezgin */}
        <g className="scene-traveller">
          <rect x="573" y="279" width="56" height="3" fill="#0d0b0a" opacity="0.7" />
          <g transform="translate(580 207) scale(3)">
            <path fill="#2a1d14" d="M2 0h6v2h2v6H0V2h2z" />
            <path fill="#e2b48c" d="M2 3h6v5H2z" />
            <path fill="#1a1310" d="M7 4h1v1H7z" />
            <path fill="#2f2f36" d="M1 9h8v9H1z" />
            <path fill="#e5484d" d="M2 9h6v2H2z" />
            <path fill="#e2b48c" d="M0 10h1v7H0zm9 0h1v7H9z" />
            <path fill="#3d5b8c" d="M2 18h6v5H2z" />
            <path fill="#141210" d="M1 23h3v3H1zm6 0h3v3H7z" />
            <path fill="#6b4a2e" d="M9 12h4v7H9z" />
            <path fill="#f2c14e" d="M10 13h2v4h-2z" />
          </g>
        </g>

        <g fill="#4a3a2e">
          <rect x="172" y="276" width="3" height="9" /><rect x="178" y="280" width="3" height="5" />
          <rect x="384" y="278" width="3" height="7" /><rect x="391" y="274" width="3" height="11" />
          <rect x="728" y="277" width="3" height="8" /><rect x="736" y="280" width="3" height="5" />
          <rect x="984" y="276" width="3" height="9" /><rect x="990" y="279" width="3" height="6" />
        </g>
      </svg>

      <div className="scene-hud mono" aria-hidden="true">
        <span className="scene-count">◆ {postCount} yazı</span>
        <span className="scene-topics">felsefe · ilahiyat · cs · mitoloji</span>
      </div>
      <p className="scene-hint mono">düşünceden yazıya, yazıdan sohbete</p>
    </section>
  );
}
