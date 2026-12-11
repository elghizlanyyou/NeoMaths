/* SVG figures for the PDF fiches — clean, print-ready line art */
const wrap = (inner, vb = "0 0 320 200") =>
  `<svg class="fig" viewBox="${vb}" xmlns="http://www.w3.org/2000/svg" role="img">${inner}</svg>`;

const NAVY = "#0B2347", GOLD = "#C0902A", JADE = "#0E7466", INK = "#465773";

const figures = {
  pythagore: () => wrap(`
    <path d="M40 160 L280 160 L280 40" fill="none" stroke="${NAVY}" stroke-width="2.4"/>
    <path d="M40 160 L280 40" fill="none" stroke="${GOLD}" stroke-width="2.4"/>
    <path d="M258 160 A22 22 0 0 0 280 138" fill="none" stroke="${INK}" stroke-width="1.4"/>
    <rect x="40" y="160" width="0" height="0"/>
    <text x="150" y="182" font-family="Georgia,serif" font-style="italic" font-size="15" fill="${NAVY}">b</text>
    <text x="290" y="104" font-family="Georgia,serif" font-style="italic" font-size="15" fill="${NAVY}">c</text>
    <text x="146" y="92" font-family="Georgia,serif" font-style="italic" font-size="15" fill="${GOLD}">h</text>
    <circle cx="40" cy="160" r="3" fill="${NAVY}"/><circle cx="280" cy="160" r="3" fill="${NAVY}"/><circle cx="280" cy="40" r="3" fill="${NAVY}"/>
    <text x="34" y="176" font-family="Georgia,serif" font-size="12" fill="${INK}">A</text>
    <text x="286" y="174" font-family="Georgia,serif" font-size="12" fill="${INK}">B</text>
    <text x="286" y="36" font-family="Georgia,serif" font-size="12" fill="${INK}">C</text>
    <text x="188" y="118" font-family="Georgia,serif" font-size="12" fill="${INK}">hypoténuse</text>
  `),

  thales: () => wrap(`
    <path d="M30 172 L290 172 L210 30 Z" fill="none" stroke="${NAVY}" stroke-width="2.2"/>
    <path d="M78 172 L182 86" fill="none" stroke="${GOLD}" stroke-width="2.2"/>
    <text x="24" y="188" font-family="Georgia,serif" font-size="12" fill="${INK}">B</text>
    <text x="292" y="188" font-family="Georgia,serif" font-size="12" fill="${INK}">C</text>
    <text x="206" y="24" font-family="Georgia,serif" font-size="12" fill="${INK}">A</text>
    <text x="70" y="188" font-family="Georgia,serif" font-size="12" fill="${GOLD}">M</text>
    <text x="184" y="80" font-family="Georgia,serif" font-size="12" fill="${GOLD}">N</text>
    <path d="M96 172 l6 -9 M150 172 l6 -9" stroke="${GOLD}" stroke-width="1.6"/>
    <path d="M196 100 l-8 6 M214 68 l-8 6" stroke="${GOLD}" stroke-width="1.6"/>
    <text x="120" y="120" font-family="Georgia,serif" font-style="italic" font-size="13" fill="${NAVY}">(MN) ∥ (BC)</text>
  `),

  cercle: () => wrap(`
    <circle cx="160" cy="100" r="66" fill="none" stroke="${NAVY}" stroke-width="2.2"/>
    <circle cx="160" cy="100" r="3" fill="${NAVY}"/>
    <path d="M160 100 L226 100" stroke="${INK}" stroke-width="1.2" stroke-dasharray="4 4"/>
    <path d="M160 100 L160 34" stroke="${GOLD}" stroke-width="2.2"/>
    <path d="M160 34 A66 66 0 0 1 226 100" fill="none" stroke="${GOLD}" stroke-width="1.6" stroke-dasharray="5 4"/>
    <text x="150" y="118" font-family="Georgia,serif" font-size="12" fill="${INK}">O</text>
    <text x="166" y="70" font-family="Georgia,serif" font-style="italic" font-size="13" fill="${GOLD}">R</text>
    <text x="186" y="88" font-family="Georgia,serif" font-size="11" fill="${INK}">rayon</text>
    <path d="M96 76 l14 0 M110 76 l-14 0" stroke="${INK}" stroke-width="0"/>
    <text x="34" y="104" font-family="Georgia,serif" font-size="12" fill="${INK}">(d)</text>
    <path d="M60 60 L104 142" stroke="${JADE}" stroke-width="2" stroke-dasharray="6 4"/>
  `),

  triangle_rect: () => wrap(`
    <path d="M46 158 L282 158 L46 46 Z" fill="none" stroke="${NAVY}" stroke-width="2.4"/>
    <path d="M46 138 A20 20 0 0 0 66 158" fill="none" stroke="${INK}" stroke-width="1.4"/>
    <text x="40" y="174" font-family="Georgia,serif" font-size="12" fill="${INK}">A</text>
    <text x="288" y="172" font-family="Georgia,serif" font-size="12" fill="${INK}">B</text>
    <text x="36" y="42" font-family="Georgia,serif" font-size="12" fill="${INK}">C</text>
    <text x="60" y="90" font-family="Georgia,serif" font-style="italic" font-size="13" fill="${GOLD}">opposé</text>
    <text x="170" y="180" font-family="Georgia,serif" font-style="italic" font-size="13" fill="${JADE}">adjacent</text>
    <text x="178" y="90" font-family="Georgia,serif" font-style="italic" font-size="13" fill="${NAVY}">hypoténuse</text>
    <path d="M96 158 A50 50 0 0 0 82 128" fill="none" stroke="${GOLD}" stroke-width="1.6"/>
    <text x="92" y="146" font-family="Georgia,serif" font-style="italic" font-size="12" fill="${GOLD}">α</text>
  `),

  circuit: () => wrap(`
    <path d="M60 60 H260 M260 60 V150 M260 150 H60 M60 150 V60" fill="none" stroke="${NAVY}" stroke-width="2" stroke-linejoin="round"/>
    <rect x="140" y="44" width="42" height="32" rx="4" fill="#FFFDF8" stroke="${NAVY}" stroke-width="2"/>
    <path d="M150 60 h22 M161 49 v22" stroke="${NAVY}" stroke-width="2"/>
    <circle cx="192" cy="60" r="11" fill="#FFFDF8" stroke="${GOLD}" stroke-width="2.2"/>
    <text x="187" y="65" font-family="Georgia,serif" font-size="12" fill="${GOLD}">A</text>
    <circle cx="60" cy="105" r="13" fill="#FFFDF8" stroke="${JADE}" stroke-width="2.2"/>
    <path d="M52 105 h16 M60 97 v16" stroke="${JADE}" stroke-width="1.6"/>
    <text x="26" y="109" font-family="Georgia,serif" font-size="12" fill="${INK}">G</text>
    <rect x="246" y="88" width="28" height="34" rx="4" fill="#FFFDF8" stroke="${NAVY}" stroke-width="2"/>
    <path d="M252 96 h16 M252 103 h16 M252 110 h16" stroke="${NAVY}" stroke-width="1.2"/>
    <text x="286" y="110" font-family="Georgia,serif" font-size="12" fill="${INK}">R</text>
    <path d="M118 52 v16" stroke="${INK}" stroke-width="1.4"/>
    <text x="112" y="40" font-family="Georgia,serif" font-size="11" fill="${INK}">interrupteur</text>
    <text x="96" y="176" font-family="Georgia,serif" font-style="italic" font-size="12" fill="${INK}">circuit en série : un seul chemin pour le courant</text>
  `),

  lentille: () => wrap(`
    <path d="M170 30 Q188 100 170 170 Q152 100 170 30 Z" fill="rgba(14,116,102,.08)" stroke="${JADE}" stroke-width="2.2"/>
    <path d="M20 100 H300" stroke="${INK}" stroke-width="1" stroke-dasharray="5 4"/>
    <circle cx="170" cy="100" r="2.8" fill="${NAVY}"/>
    <circle cx="200" cy="100" r="2.6" fill="${GOLD}"/><circle cx="140" cy="100" r="2.6" fill="${GOLD}"/>
    <text x="204" y="96" font-family="Georgia,serif" font-size="11" fill="${GOLD}">F′</text>
    <text x="118" y="96" font-family="Georgia,serif" font-size="11" fill="${GOLD}">F</text>
    <path d="M60 60 L170 100 L246 168 M60 60 L170 100" stroke="${NAVY}" stroke-width="1.8" fill="none"/>
    <path d="M60 60 h-16" stroke="${NAVY}" stroke-width="3"/>
    <text x="34" y="80" font-family="Georgia,serif" font-size="11" fill="${INK}">objet</text>
    <path d="M226 142 l16 22 M250 142 l-16 22" stroke="${GOLD}" stroke-width="1.6"/>
    <text x="222" y="182" font-family="Georgia,serif" font-size="11" fill="${GOLD}">image renversée</text>
  `),

  graph_ohm: () => wrap(`
    <path d="M56 24 V160 H288" fill="none" stroke="${NAVY}" stroke-width="2"/>
    <path d="M56 160 L232 52" fill="none" stroke="${GOLD}" stroke-width="2.6"/>
    <circle cx="148" cy="103" r="4" fill="${GOLD}"/>
    <path d="M148 103 H56" stroke="${INK}" stroke-width="1" stroke-dasharray="3 3"/>
    <path d="M148 103 V160" stroke="${INK}" stroke-width="1" stroke-dasharray="3 3"/>
    <text x="30" y="26" font-family="Georgia,serif" font-style="italic" font-size="12" fill="${NAVY}">U (V)</text>
    <text x="252" y="178" font-family="Georgia,serif" font-style="italic" font-size="12" fill="${NAVY}">I (A)</text>
    <text x="150" y="158" font-family="Georgia,serif" font-size="10" fill="${INK}">0,15</text>
    <text x="98" y="100" font-family="Georgia,serif" font-size="10" fill="${INK}">4,5</text>
    <text x="196" y="76" font-family="Georgia,serif" font-style="italic" font-size="12" fill="${GOLD}">droite : R = U/I</text>
  `),

  frise: () => wrap(`
    <path d="M20 150 H300" stroke="${INK}" stroke-width="1.4"/>
    <path d="M60 60 L140 132" stroke="${GOLD}" stroke-width="2.2"/>
    <path d="M140 132 L240 52" stroke="${NAVY}" stroke-width="2.2"/>
    <circle cx="140" cy="132" r="4" fill="${NAVY}"/>
    <text x="30" y="52" font-family="Georgia,serif" font-style="italic" font-size="12" fill="${GOLD}">x² + 4x + 4</text>
    <text x="196" y="40" font-family="Georgia,serif" font-style="italic" font-size="12" fill="${NAVY}">(x + 2)²</text>
    <text x="70" y="168" font-family="Georgia,serif" font-size="11" fill="${INK}">développer</text>
    <text x="186" y="168" font-family="Georgia,serif" font-size="11" fill="${INK}">factoriser</text>
  `, "0 0 320 190"),
};

module.exports = figures;
