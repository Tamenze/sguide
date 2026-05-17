import { useState } from "react";

const C = {
  bg: "#FAFAF7", card: "#FFFFFF", text: "#2C2C2A", muted: "#8A897F",
  border: "#DDD9CE",
  purple: "#6958D1", purpleL: "#EEEDFE", purpleD: "#3C3489",
  green: "#1A9E6F", greenL: "#E1F5EE", greenD: "#085041",
  amber: "#BA7517", amberL: "#FAEEDA", amberD: "#7A4D0A",
  coral: "#D85A30", coralL: "#FAECE7", coralD: "#993C1D",
  blue: "#378ADD", blueL: "#E6F1FB", blueD: "#0C447C",
};

const SECTIONS = [
  {
    title: "1. Atomic Structure & Electrons",
    entries: [
      {
        id: 1, title: "Protons, neutrons, electrons",
        tag: "Key fact",
        body: "Atomic number (Z) = protons. Protons define the element. In a neutral atom, electrons = protons. In an ion, they differ. Mass number = protons + neutrons. Atomic mass on the table is the weighted average of all isotopes.",
        svg: `<svg viewBox="0 0 560 165" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="560" height="30" rx="6" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/><text x="16" y="20" font-size="11" fill="${C.purpleD}"><tspan font-weight="500">Protons (p⁺):</tspan> atomic number Z. Defines the element. Can never change.</text><rect x="0" y="36" width="560" height="30" rx="6" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="16" y="56" font-size="11" fill="${C.greenD}"><tspan font-weight="500">Neutrons (n⁰):</tspan> mass number − atomic number. NOT always equal to protons.</text><rect x="0" y="72" width="560" height="30" rx="6" fill="${C.blueL}" stroke="${C.blue}" stroke-width="0.5"/><text x="16" y="92" font-size="11" fill="${C.blueD}"><tspan font-weight="500">Electrons (e⁻):</tspan> neutral atom → e⁻ = p⁺. Ion → e⁻ = p⁺ − charge.</text><rect x="0" y="110" width="560" height="50" rx="6" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/><text x="16" y="130" font-size="11" font-weight="500" fill="${C.amberD}">Calculating:</text><text x="16" y="148" font-size="10" fill="${C.amberD}">O: Z=8 → 8p⁺, 8e⁻. Mass number 16 → 16−8 = 8 neutrons. O²⁻ ion → 8p⁺, 10e⁻.</text></svg>`,
      },
      {
        id: 2, title: "Isotopes",
        tag: "Key fact",
        body: "Isotopes = same element (same protons), different number of neutrons. Changing protons changes the element entirely. Changing neutrons just changes the mass.",
        svg: `<svg viewBox="0 0 560 60" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="270" height="50" rx="8" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/><text x="135" y="18" text-anchor="middle" font-size="11" font-weight="500" fill="${C.purpleD}">¹²C: 6p, 6n</text><text x="135" y="38" text-anchor="middle" font-size="10" fill="${C.purpleD}">¹³C: 6p, 7n — same element!</text><rect x="290" y="0" width="270" height="50" rx="8" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/><text x="425" y="18" text-anchor="middle" font-size="11" font-weight="500" fill="${C.coralD}">Change protons?</text><text x="425" y="38" text-anchor="middle" font-size="10" fill="${C.coralD}">Different element entirely.</text></svg>`,
      },
      {
        id: 3, title: "Bond types: covalent vs ionic vs metallic",
        tag: "Key fact",
        body: "Covalent = sharing electrons (between nonmetals). Ionic = full electron transfer (metal + nonmetal). Use ΔEN to classify: 0–0.4 nonpolar covalent, 0.4–1.7 polar covalent, >1.7 ionic. All ionic bonds are polar by definition.",
        svg: `<svg viewBox="0 0 560 130" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="175" height="66" rx="8" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="87" y="18" text-anchor="middle" font-size="11" font-weight="500" fill="${C.greenD}">Covalent</text><text x="87" y="34" text-anchor="middle" font-size="10" fill="${C.greenD}">Sharing electrons</text><text x="87" y="50" text-anchor="middle" font-size="9" fill="${C.muted}">ΔEN &lt; 1.7</text><rect x="192" y="0" width="175" height="66" rx="8" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/><text x="279" y="18" text-anchor="middle" font-size="11" font-weight="500" fill="${C.coralD}">Ionic</text><text x="279" y="34" text-anchor="middle" font-size="10" fill="${C.coralD}">Full e⁻ transfer</text><text x="279" y="50" text-anchor="middle" font-size="9" fill="${C.muted}">ΔEN &gt; 1.7</text><rect x="384" y="0" width="176" height="66" rx="8" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/><text x="472" y="18" text-anchor="middle" font-size="11" font-weight="500" fill="${C.amberD}">Metallic</text><text x="472" y="34" text-anchor="middle" font-size="10" fill="${C.amberD}">Sea of shared e⁻</text><text x="472" y="50" text-anchor="middle" font-size="9" fill="${C.muted}">Metal + metal</text><rect x="0" y="76" width="560" height="48" rx="6" fill="#F1EFE8" stroke="#D3D1C7" stroke-width="0.5"/><text x="280" y="94" text-anchor="middle" font-size="10" fill="${C.text}">Covalent splits further: nonpolar (ΔEN 0–0.4) vs polar (ΔEN 0.4–1.7)</text><text x="280" y="112" text-anchor="middle" font-size="10" fill="${C.muted}">Polar covalent = unequal sharing → δ+ and δ− ends → this leads to molecular polarity → IMFs</text></svg>`,
      },
      {
        id: 4, title: "Valence electron count",
        tag: "Key fact",
        body: "For main-group elements, group number = valence electrons. From the config: highest n → grab ALL electrons in that level. Core electrons never bond.",
        svg: `<svg viewBox="0 0 560 80" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="560" height="34" rx="6" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/><text x="280" y="22" text-anchor="middle" font-size="11" font-weight="500" fill="${C.purpleD}">Highest n → count ALL electrons in that level = valence electrons</text><rect x="0" y="42" width="560" height="34" rx="6" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="280" y="64" text-anchor="middle" font-size="11" font-weight="500" fill="${C.greenD}">Shortcut: main group → group number = valence count (S is group 16 → 6)</text></svg>`,
      },
      {
        id: 2, title: "Orbital capacities",
        tag: "Key fact",
        body: "s = 2, p = 6, d = 10, f = 14. Pattern: goes up by 4 each time.",
        svg: `<svg viewBox="0 0 560 36" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="4" width="120" height="28" rx="6" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/><text x="60" y="23" text-anchor="middle" font-size="12" font-weight="600" fill="${C.purpleD}">s = 2</text><rect x="140" y="4" width="120" height="28" rx="6" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="200" y="23" text-anchor="middle" font-size="12" font-weight="600" fill="${C.greenD}">p = 6</text><rect x="280" y="4" width="120" height="28" rx="6" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/><text x="340" y="23" text-anchor="middle" font-size="12" font-weight="600" fill="${C.amberD}">d = 10</text><rect x="420" y="4" width="120" height="28" rx="6" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/><text x="480" y="23" text-anchor="middle" font-size="12" font-weight="600" fill="${C.coralD}">f = 14</text></svg>`,
      },
      {
        id: 3, title: "Lone pairs vs paired electrons",
        tag: "Concept",
        body: '"Lone pair" only applies in a molecule (non-bonding valence electrons). On a free atom they\'re just paired electrons. Every lone pair is paired electrons, but not vice versa.',
        svg: `<svg viewBox="0 0 560 80" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="270" height="50" rx="8" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/><text x="135" y="18" text-anchor="middle" font-size="11" font-weight="600" fill="${C.purpleD}">Paired electrons (broad)</text><text x="135" y="36" text-anchor="middle" font-size="10" fill="${C.purpleD}">Any 2 electrons sharing an orbital.</text><rect x="290" y="0" width="270" height="50" rx="8" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="425" y="18" text-anchor="middle" font-size="11" font-weight="600" fill="${C.greenD}">Lone pair (specific)</text><text x="425" y="36" text-anchor="middle" font-size="10" fill="${C.greenD}">Non-bonding valence e⁻ in a molecule.</text><rect x="0" y="58" width="560" height="22" rx="4" fill="#F1EFE8" stroke="#D3D1C7" stroke-width="0.5"/><text x="280" y="74" text-anchor="middle" font-size="10" fill="${C.text}">The label "lone pair" only applies once bonds exist.</text></svg>`,
      },
      {
        id: 4, title: "Expanded octets: period matters",
        tag: "Key rule",
        body: "Period 2 (C, N, O, F): hard cap at 8, no d orbitals. Period 3+ (S, P, Cl): CAN exceed 8 — empty d orbitals = room.",
        svg: `<svg viewBox="0 0 560 55" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="270" height="50" rx="8" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/><text x="135" y="18" text-anchor="middle" font-size="11" font-weight="500" fill="${C.coralD}">Period 2 (C, N, O, F)</text><text x="135" y="36" text-anchor="middle" font-size="10" fill="${C.coralD}">Hard cap at 8. No d orbitals.</text><rect x="290" y="0" width="270" height="50" rx="8" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="425" y="18" text-anchor="middle" font-size="11" font-weight="500" fill="${C.greenD}">Period 3+ (S, P, Cl...)</text><text x="425" y="36" text-anchor="middle" font-size="10" fill="${C.greenD}">CAN exceed 8. Empty d orbitals = room.</text></svg>`,
      },
    ],
  },
  {
    title: "2. Lewis Structures — The 5-Step Method",
    entries: [
      {
        id: 5, title: "The 5 steps",
        tag: "Method",
        body: "This method works for every Lewis structure. Follow in order.",
        svg: `<svg viewBox="0 0 560 210" xmlns="http://www.w3.org/2000/svg"><defs><marker id="a1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M2 1L8 5L2 9" fill="none" stroke="${C.muted}" stroke-width="1.5" stroke-linecap="round"/></marker></defs><rect x="0" y="0" width="560" height="34" rx="6" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/><text x="16" y="22" font-size="11" fill="${C.purpleD}"><tspan font-weight="600">1.</tspan> Count total valence e⁻. For ions: subtract for +, add for −.</text><line x1="280" y1="34" x2="280" y2="42" stroke="${C.muted}" stroke-width="0.5" marker-end="url(#a1)"/><rect x="0" y="44" width="560" height="34" rx="6" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="16" y="66" font-size="11" fill="${C.greenD}"><tspan font-weight="600">2.</tspan> Least electronegative atom in center. H is always outer.</text><line x1="280" y1="78" x2="280" y2="86" stroke="${C.muted}" stroke-width="0.5" marker-end="url(#a1)"/><rect x="0" y="88" width="560" height="34" rx="6" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/><text x="16" y="110" font-size="11" fill="${C.coralD}"><tspan font-weight="600">3.</tspan> Single bonds to each outer atom. Each bond = 2 e⁻. Subtract from total.</text><line x1="280" y1="122" x2="280" y2="130" stroke="${C.muted}" stroke-width="0.5" marker-end="url(#a1)"/><rect x="0" y="132" width="560" height="34" rx="6" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/><text x="16" y="154" font-size="11" fill="${C.amberD}"><tspan font-weight="600">4.</tspan> Remaining e⁻ as lone pairs. Fill outer atoms to octet first, then center.</text><line x1="280" y1="166" x2="280" y2="174" stroke="${C.muted}" stroke-width="0.5" marker-end="url(#a1)"/><rect x="0" y="176" width="560" height="34" rx="6" fill="${C.blueL}" stroke="${C.blue}" stroke-width="0.5"/><text x="16" y="198" font-size="11" fill="${C.blueD}"><tspan font-weight="600">5.</tspan> Check octets. Center short? Convert outer LP into double/triple bond.</text></svg>`,
      },
      {
        id: 6, title: "Ion electron count",
        tag: "Watch out",
        body: "The charge changes the electron pool: CO₃²⁻ adds 2 (= 24 total). NH₄⁺ subtracts 1 (= 8 total). This is step 1 — get it wrong and everything else breaks.",
        svg: `<svg viewBox="0 0 560 55" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="270" height="50" rx="8" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/><text x="135" y="18" text-anchor="middle" font-size="11" font-weight="500" fill="${C.coralD}">Cations (+) → subtract e⁻</text><text x="135" y="36" text-anchor="middle" font-size="10" fill="${C.coralD}">NH₄⁺: 5 + 4(1) − 1 = 8 e⁻</text><rect x="290" y="0" width="270" height="50" rx="8" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="425" y="18" text-anchor="middle" font-size="11" font-weight="500" fill="${C.greenD}">Anions (−) → add e⁻</text><text x="425" y="36" text-anchor="middle" font-size="10" fill="${C.greenD}">CO₃²⁻: 4 + 3(6) + 2 = 24 e⁻</text></svg>`,
      },
      {
        id: 7, title: "Bond notation",
        tag: "Reference",
        body: "Single line = 2 e⁻. Double = 4. Triple = 6. Wedge = toward you. Dash = away. Straight = in the page plane.",
        svg: `<svg viewBox="0 0 560 130" xmlns="http://www.w3.org/2000/svg"><line x1="20" y1="18" x2="70" y2="18" stroke="${C.text}" stroke-width="2.5" stroke-linecap="round"/><text x="85" y="22" font-size="11" fill="${C.text}">single = 2 e⁻</text><line x1="200" y1="14" x2="250" y2="14" stroke="${C.text}" stroke-width="2"/><line x1="200" y1="22" x2="250" y2="22" stroke="${C.text}" stroke-width="2"/><text x="265" y="22" font-size="11" fill="${C.text}">double = 4 e⁻</text><line x1="380" y1="12" x2="430" y2="12" stroke="${C.text}" stroke-width="1.5"/><line x1="380" y1="18" x2="430" y2="18" stroke="${C.text}" stroke-width="1.5"/><line x1="380" y1="24" x2="430" y2="24" stroke="${C.text}" stroke-width="1.5"/><text x="445" y="22" font-size="11" fill="${C.text}">triple = 6 e⁻</text><line x1="20" y1="60" x2="70" y2="60" stroke="${C.text}" stroke-width="2.5" stroke-linecap="round"/><text x="85" y="64" font-size="11" fill="${C.text}">in plane of page</text><polygon points="200,54 250,48 250,66" fill="${C.text}"/><text x="265" y="64" font-size="11" fill="${C.text}">wedge = toward you</text><line x1="380" y1="60" x2="430" y2="60" stroke="${C.text}" stroke-width="2.5" stroke-dasharray="4 3"/><text x="445" y="64" font-size="11" fill="${C.text}">dash = away from you</text><rect x="0" y="86" width="560" height="34" rx="6" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/><text x="280" y="108" text-anchor="middle" font-size="11" fill="${C.amberD}">Covalent = sharing e⁻. Ionic = full transfer.</text></svg>`,
      },
    ],
  },
  {
    title: "3. VSEPR — Molecular Shapes",
    entries: [
      {
        id: 8, title: "3-step shape method",
        tag: "Method",
        body: "Step 1: count TOTAL electron groups (bonds + LPs; double/triple = 1 group). Step 2: total → parent geometry. Step 3: remove LPs visually → shape name you report.",
        svg: `<svg viewBox="0 0 560 100" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="560" height="28" rx="6" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/><text x="16" y="19" font-size="11" fill="${C.purpleD}"><tspan font-weight="600">1.</tspan> Count TOTAL groups (bonds + LPs). Double/triple = 1 group.</text><rect x="0" y="34" width="560" height="28" rx="6" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="16" y="53" font-size="11" fill="${C.greenD}"><tspan font-weight="600">2.</tspan> Total → PARENT geometry + starting angle.</text><rect x="0" y="68" width="560" height="28" rx="6" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/><text x="16" y="87" font-size="11" fill="${C.amberD}"><tspan font-weight="600">3.</tspan> Remove LPs → the shape of what's LEFT is the name you report.</text></svg>`,
      },
      {
        id: 9, title: "Shape family tree with drawings",
        tag: "Reference",
        body: "Solid line = in-plane bond. Wedge (▶) = toward you. Dashed line = behind page. Dotted line with 'LP' = lone pair. Each LP squeezes ~2.5°.",
        svg: `<svg viewBox="0 0 560 900" xmlns="http://www.w3.org/2000/svg">

          <rect x="0" y="0" width="560" height="110" rx="6" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/>
          <text x="16" y="20" font-size="12" font-weight="600" fill="${C.purpleD}">2 groups → Linear 180°</text>
          <text x="16" y="36" font-size="10" fill="${C.muted}">BeCl₂, CO₂, SCN⁻</text>
          <text x="215" y="75" text-anchor="middle" font-size="10" fill="${C.purpleD}">A</text>
          <line x1="228" y1="72" x2="268" y2="72" stroke="${C.purple}" stroke-width="2"/>
          <circle cx="280" cy="72" r="10" fill="${C.purple}" opacity="0.15"/><text x="280" y="76" text-anchor="middle" font-size="10" font-weight="500" fill="${C.purpleD}">C</text>
          <line x1="292" y1="72" x2="332" y2="72" stroke="${C.purple}" stroke-width="2"/>
          <text x="345" y="75" text-anchor="middle" font-size="10" fill="${C.purpleD}">A</text>
          <text x="280" y="100" text-anchor="middle" font-size="9" fill="${C.purpleD}">← 180° →</text>

          <rect x="0" y="120" width="560" height="160" rx="6" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/>
          <text x="16" y="140" font-size="12" font-weight="600" fill="${C.greenD}">3 groups → Trigonal planar 120°</text>
          <text x="16" y="156" font-size="10" fill="${C.greenD}">3b 0LP: trig. planar (BF₃)</text>
          <text x="290" y="156" font-size="10" fill="${C.greenD}">2b 1LP: bent ~118° (SO₂)</text>
          <circle cx="140" cy="210" r="10" fill="${C.green}" opacity="0.15"/><text x="140" y="214" text-anchor="middle" font-size="9" font-weight="500" fill="${C.greenD}">B</text>
          <line x1="140" y1="200" x2="140" y2="172" stroke="${C.green}" stroke-width="2"/>
          <text x="140" y="168" text-anchor="middle" font-size="9" fill="${C.greenD}">F</text>
          <line x1="150" y1="216" x2="178" y2="236" stroke="${C.green}" stroke-width="2"/>
          <text x="186" y="244" font-size="9" fill="${C.greenD}">F</text>
          <line x1="130" y1="216" x2="102" y2="236" stroke="${C.green}" stroke-width="2"/>
          <text x="92" y="244" font-size="9" fill="${C.greenD}">F</text>
          <text x="140" y="264" text-anchor="middle" font-size="9" fill="${C.greenD}">120° all</text>

          <circle cx="420" cy="210" r="10" fill="${C.green}" opacity="0.15"/><text x="420" y="214" text-anchor="middle" font-size="9" font-weight="500" fill="${C.greenD}">S</text>
          <line x1="420" y1="200" x2="420" y2="175" stroke="${C.green}" stroke-width="1.5" stroke-dasharray="3 2"/>
          <text x="428" y="172" font-size="8" fill="${C.muted}">LP</text>
          <line x1="430" y1="216" x2="458" y2="236" stroke="${C.green}" stroke-width="2"/>
          <text x="466" y="244" font-size="9" fill="${C.greenD}">O</text>
          <line x1="410" y1="216" x2="382" y2="236" stroke="${C.green}" stroke-width="2"/>
          <text x="372" y="244" font-size="9" fill="${C.greenD}">O</text>
          <text x="420" y="264" text-anchor="middle" font-size="9" fill="${C.greenD}">~118°</text>

          <rect x="0" y="290" width="560" height="220" rx="6" fill="${C.blueL}" stroke="${C.blue}" stroke-width="0.5"/>
          <text x="16" y="310" font-size="12" font-weight="600" fill="${C.blueD}">4 groups → Tetrahedral 109.5° — MOST TESTED</text>
          <text x="16" y="326" font-size="10" fill="${C.blueD}">4b 0LP: tetrahedral (CH₄)</text>
          <text x="200" y="326" font-size="10" fill="${C.blueD}">3b 1LP: trig. pyramidal ~107° (NH₃)</text>
          <text x="430" y="326" font-size="10" fill="${C.blueD}">2b 2LP: bent ~104.5° (H₂O)</text>

          <circle cx="80" cy="390" r="10" fill="${C.blue}" opacity="0.15"/><text x="80" y="394" text-anchor="middle" font-size="9" font-weight="500" fill="${C.blueD}">C</text>
          <line x1="80" y1="380" x2="80" y2="348" stroke="${C.blue}" stroke-width="2"/>
          <text x="80" y="344" text-anchor="middle" font-size="9" fill="${C.blueD}">H</text>
          <line x1="90" y1="396" x2="120" y2="420" stroke="${C.blue}" stroke-width="2"/>
          <text x="126" y="428" font-size="9" fill="${C.blueD}">H</text>
          <line x1="70" y1="396" x2="40" y2="420" stroke="${C.blue}" stroke-width="2"/>
          <text x="30" y="428" font-size="9" fill="${C.blueD}">H</text>
          <polygon points="80,400 92,416 68,416" fill="${C.blue}" opacity="0.5"/>
          <text x="80" y="432" text-anchor="middle" font-size="8" fill="${C.blueD}">H (wedge)</text>
          <text x="80" y="494" text-anchor="middle" font-size="9" fill="${C.blueD}">109.5°</text>

          <circle cx="280" cy="390" r="10" fill="${C.blue}" opacity="0.15"/><text x="280" y="394" text-anchor="middle" font-size="9" font-weight="500" fill="${C.blueD}">N</text>
          <line x1="280" y1="380" x2="280" y2="352" stroke="${C.blue}" stroke-width="1.5" stroke-dasharray="3 2"/>
          <text x="288" y="350" font-size="8" fill="${C.muted}">LP</text>
          <line x1="290" y1="396" x2="318" y2="420" stroke="${C.blue}" stroke-width="2"/>
          <text x="324" y="428" font-size="9" fill="${C.blueD}">H</text>
          <line x1="270" y1="396" x2="242" y2="420" stroke="${C.blue}" stroke-width="2"/>
          <text x="232" y="428" font-size="9" fill="${C.blueD}">H</text>
          <polygon points="280,400 292,416 268,416" fill="${C.blue}" opacity="0.5"/>
          <text x="280" y="432" text-anchor="middle" font-size="8" fill="${C.blueD}">H (wedge)</text>
          <text x="280" y="494" text-anchor="middle" font-size="9" fill="${C.blueD}">~107°</text>

          <circle cx="480" cy="390" r="10" fill="${C.blue}" opacity="0.15"/><text x="480" y="394" text-anchor="middle" font-size="9" font-weight="500" fill="${C.blueD}">O</text>
          <line x1="480" y1="380" x2="468" y2="352" stroke="${C.blue}" stroke-width="1.5" stroke-dasharray="3 2"/>
          <text x="460" y="350" font-size="8" fill="${C.muted}">LP</text>
          <line x1="488" y1="380" x2="500" y2="352" stroke="${C.blue}" stroke-width="1.5" stroke-dasharray="3 2"/>
          <text x="506" y="350" font-size="8" fill="${C.muted}">LP</text>
          <line x1="490" y1="396" x2="518" y2="420" stroke="${C.blue}" stroke-width="2"/>
          <text x="524" y="428" font-size="9" fill="${C.blueD}">H</text>
          <line x1="470" y1="396" x2="442" y2="420" stroke="${C.blue}" stroke-width="2"/>
          <text x="432" y="428" font-size="9" fill="${C.blueD}">H</text>
          <text x="480" y="494" text-anchor="middle" font-size="9" fill="${C.blueD}">~104.5°</text>

          <rect x="0" y="520" width="560" height="160" rx="6" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/>
          <text x="16" y="540" font-size="12" font-weight="600" fill="${C.coralD}">5 groups → Trig. bipyramidal (eq 120° + ax 90°)</text>
          <text x="16" y="556" font-size="10" fill="${C.coralD}">5b 0LP: trig. bipyramidal (PCl₅)</text>
          <text x="290" y="556" font-size="10" fill="${C.coralD}">4b 1LP: seesaw · 3b 2LP: T-shape · 2b 3LP: linear</text>
          <circle cx="140" cy="610" r="10" fill="${C.coral}" opacity="0.15"/><text x="140" y="614" text-anchor="middle" font-size="9" font-weight="500" fill="${C.coralD}">P</text>
          <line x1="140" y1="600" x2="140" y2="572" stroke="${C.coral}" stroke-width="2"/>
          <text x="140" y="568" text-anchor="middle" font-size="9" fill="${C.coralD}">Cl ax</text>
          <line x1="140" y1="620" x2="140" y2="652" stroke="${C.coral}" stroke-width="2"/>
          <text x="140" y="664" text-anchor="middle" font-size="9" fill="${C.coralD}">Cl ax</text>
          <line x1="150" y1="606" x2="186" y2="590" stroke="${C.coral}" stroke-width="2"/>
          <text x="194" y="588" font-size="9" fill="${C.coralD}">Cl</text>
          <line x1="130" y1="606" x2="94" y2="590" stroke="${C.coral}" stroke-width="2"/>
          <text x="80" y="588" font-size="9" fill="${C.coralD}">Cl</text>
          <polygon points="140,620 148,644 132,644" fill="${C.coral}" opacity="0.0"/>
          <line x1="150" y1="614" x2="186" y2="630" stroke="${C.coral}" stroke-width="2"/>
          <text x="194" y="634" font-size="9" fill="${C.coralD}">Cl</text>
          <text x="158" y="598" font-size="8" fill="${C.coralD}">120°</text>
          <text x="108" y="604" font-size="8" fill="${C.coralD}">90°</text>

          <circle cx="420" cy="610" r="10" fill="${C.coral}" opacity="0.15"/><text x="420" y="614" text-anchor="middle" font-size="9" font-weight="500" fill="${C.coralD}">Cl</text>
          <line x1="420" y1="600" x2="420" y2="572" stroke="${C.coral}" stroke-width="2"/>
          <text x="420" y="568" text-anchor="middle" font-size="9" fill="${C.coralD}">F ax</text>
          <line x1="420" y1="620" x2="420" y2="652" stroke="${C.coral}" stroke-width="2"/>
          <text x="420" y="664" text-anchor="middle" font-size="9" fill="${C.coralD}">F ax</text>
          <line x1="430" y1="606" x2="466" y2="590" stroke="${C.coral}" stroke-width="1.5" stroke-dasharray="3 2"/>
          <text x="474" y="588" font-size="8" fill="${C.muted}">LP</text>
          <line x1="410" y1="606" x2="374" y2="590" stroke="${C.coral}" stroke-width="1.5" stroke-dasharray="3 2"/>
          <text x="360" y="588" font-size="8" fill="${C.muted}">LP</text>
          <line x1="410" y1="614" x2="374" y2="630" stroke="${C.coral}" stroke-width="2"/>
          <text x="360" y="634" font-size="9" fill="${C.coralD}">F eq</text>
          <text x="420" y="672" text-anchor="middle" font-size="9" fill="${C.coralD}">T-shaped (3b 2LP) ~87.5°</text>

          <rect x="0" y="690" width="560" height="140" rx="6" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/>
          <text x="16" y="710" font-size="12" font-weight="600" fill="${C.amberD}">6 groups → Octahedral 90°</text>
          <text x="16" y="726" font-size="10" fill="${C.amberD}">6b 0LP: octahedral (SF₆)</text>
          <circle cx="280" cy="775" r="10" fill="${C.amber}" opacity="0.15"/><text x="280" y="779" text-anchor="middle" font-size="9" font-weight="500" fill="${C.amberD}">S</text>
          <line x1="280" y1="765" x2="280" y2="738" stroke="${C.amber}" stroke-width="2"/>
          <text x="280" y="734" text-anchor="middle" font-size="9" fill="${C.amberD}">F</text>
          <line x1="280" y1="785" x2="280" y2="812" stroke="${C.amber}" stroke-width="2"/>
          <text x="280" y="822" text-anchor="middle" font-size="9" fill="${C.amberD}">F</text>
          <line x1="270" y1="775" x2="240" y2="775" stroke="${C.amber}" stroke-width="2"/>
          <text x="232" y="779" text-anchor="middle" font-size="9" fill="${C.amberD}">F</text>
          <line x1="290" y1="775" x2="320" y2="775" stroke="${C.amber}" stroke-width="2"/>
          <text x="328" y="779" text-anchor="middle" font-size="9" fill="${C.amberD}">F</text>
          <polygon points="280,775 268,798 292,798" fill="${C.amber}" opacity="0.4"/>
          <text x="280" y="808" text-anchor="middle" font-size="8" fill="${C.amberD}">F (wedge)</text>
          <line x1="272" y1="768" x2="256" y2="752" stroke="${C.amber}" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="248" y="748" font-size="8" fill="${C.amberD}">F (dash)</text>
          <text x="340" y="752" font-size="9" fill="${C.amberD}">90° everywhere</text>

          <rect x="0" y="845" width="560" height="44" rx="6" fill="#F1EFE8" stroke="#D3D1C7" stroke-width="0.5"/>
          <text x="280" y="864" text-anchor="middle" font-size="11" font-weight="500" fill="${C.text}">Angle tricks: 2→180  3→120  4→~110  5→120+90  6→90</text>
          <text x="280" y="882" text-anchor="middle" font-size="10" fill="${C.muted}">Each LP squeezes ~2.5°: 109.5 → 107 → 104.5</text>
        </svg>`,
      },
      {
        id: 10, title: "The subtraction ladder (4-group family)",
        tag: "Memory trick",
        body: "Start at tetrahedral. Each LP you carve off = next shape down. Angle shrinks ~2.5° each time.",
        svg: `<svg viewBox="0 0 560 120" xmlns="http://www.w3.org/2000/svg"><defs><marker id="a2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M2 1L8 5L2 9" fill="none" stroke="#D44" stroke-width="1.5" stroke-linecap="round"/></marker></defs><rect x="0" y="0" width="560" height="30" rx="6" fill="${C.blueL}" stroke="${C.blue}" stroke-width="0.5"/><text x="16" y="20" font-size="11" font-weight="500" fill="${C.blueD}">4b + 0 LP = tetrahedral 109.5° (CH₄, NH₄⁺)</text><line x1="280" y1="30" x2="280" y2="40" stroke="#D44" stroke-width="1" marker-end="url(#a2)"/><text x="305" y="39" font-size="9" fill="#D44">−1 LP</text><rect x="0" y="42" width="560" height="30" rx="6" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="16" y="62" font-size="11" font-weight="500" fill="${C.greenD}">3b + 1 LP = trig. pyramidal ~107° (NH₃, NF₃, H₃O⁺)</text><line x1="280" y1="72" x2="280" y2="82" stroke="#D44" stroke-width="1" marker-end="url(#a2)"/><text x="305" y="81" font-size="9" fill="#D44">−1 LP</text><rect x="0" y="84" width="560" height="30" rx="6" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/><text x="16" y="104" font-size="11" font-weight="500" fill="${C.amberD}">2b + 2 LP = bent ~104.5° (H₂O, H₂S)</text></svg>`,
      },
      {
        id: 11, title: "Common mistake: PCl₃",
        tag: "Watch out",
        body: "PCl₃ is NOT bent. 3 bonds + 1 LP = 4 groups → tetrahedral parent → remove 1 LP = trigonal pyramidal (~107°).",
        svg: `<svg viewBox="0 0 560 55" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="270" height="50" rx="8" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/><text x="135" y="18" text-anchor="middle" font-size="13" fill="${C.coralD}">✗ "PCl₃ is bent"</text><text x="135" y="38" text-anchor="middle" font-size="10" fill="${C.coralD}">bent = 2 bonds + 2 LP only</text><rect x="290" y="0" width="270" height="50" rx="8" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="425" y="18" text-anchor="middle" font-size="13" fill="${C.greenD}">✓ trig. pyramidal</text><text x="425" y="38" text-anchor="middle" font-size="10" fill="${C.greenD}">3b + 1LP = 4 groups → sp³</text></svg>`,
      },
    ],
  },
  {
    title: "4. Hybridization",
    entries: [
      {
        id: 12, title: "Hybridization notation",
        tag: "Key rule",
        body: 'sp³ means "1 s + 3 p orbitals blended." Superscripts count orbitals mixed, not electrons. Orbitals in = orbitals out.',
        svg: `<svg viewBox="0 0 560 80" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="560" height="36" rx="6" fill="#F1EFE8" stroke="#D3D1C7" stroke-width="0.5"/><text x="280" y="15" text-anchor="middle" font-size="12" font-weight="500" fill="${C.text}">Reading the name</text><text x="280" y="30" text-anchor="middle" font-size="12" fill="#D44"><tspan text-decoration="line-through">s²p² → electron counts</tspan></text><rect x="0" y="42" width="560" height="30" rx="6" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="280" y="62" text-anchor="middle" font-size="12" font-weight="500" fill="${C.greenD}">sp³ → 1 s-orbital + 3 p-orbitals mixed = 4 hybrid orbitals out</text></svg>`,
      },
      {
        id: 13, title: "The recipe table",
        tag: "Reference",
        body: "Total groups determines both shape AND hybridization.",
        svg: `<svg viewBox="0 0 560 148" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="560" height="24" rx="5" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/><text x="16" y="17" font-size="10" fill="${C.purpleD}">2 groups → sp → linear 180°</text><rect x="0" y="28" width="560" height="24" rx="5" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="16" y="45" font-size="10" fill="${C.greenD}">3 groups → sp² → trig. planar 120°</text><rect x="0" y="56" width="560" height="24" rx="5" fill="${C.blueL}" stroke="${C.blue}" stroke-width="0.5"/><text x="16" y="73" font-size="10" fill="${C.blueD}">4 groups → sp³ → tetrahedral 109.5°</text><rect x="0" y="84" width="560" height="24" rx="5" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/><text x="16" y="101" font-size="10" fill="${C.coralD}">5 groups → sp³d → trig. bipyramidal 120°/90°</text><rect x="0" y="112" width="560" height="24" rx="5" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/><text x="16" y="129" font-size="10" fill="${C.amberD}">6 groups → sp³d² → octahedral 90°</text></svg>`,
      },
      {
        id: 14, title: "Promote or just remix?",
        tag: "Decision tree",
        body: "Not enough unpaired electrons for the bonds needed? Promote first, then remix. Already enough? Just remix. Either way, total groups = hybrid name.",
        svg: `<svg viewBox="0 0 560 110" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="560" height="50" rx="8" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/><text x="16" y="18" font-size="11" font-weight="600" fill="${C.amberD}">Promote first (not enough unpaired)</text><text x="16" y="36" font-size="10" fill="${C.amberD}">Be (0→2), B (1→3), C (2→4), P in PCl₅ (3→5), S in SF₆ (2→6)</text><rect x="0" y="58" width="560" height="50" rx="8" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="16" y="76" font-size="11" font-weight="600" fill="${C.greenD}">Just remix (already enough unpaired)</text><text x="16" y="94" font-size="10" fill="${C.greenD}">N (3→3 bonds), O (2→2 bonds), F (1→1 bond). LPs sit in hybrid orbitals.</text></svg>`,
      },
      {
        id: 15, title: "Lone pairs count toward hybridization",
        tag: "Key rule",
        body: "CH₄, NH₃, H₂O are ALL sp³ (4 total groups). Shape differs but hybridization is the same.",
        svg: `<svg viewBox="0 0 560 70" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="175" height="42" rx="8" fill="${C.blueL}" stroke="${C.blue}" stroke-width="0.5"/><text x="87" y="16" text-anchor="middle" font-size="11" font-weight="500" fill="${C.blueD}">CH₄</text><text x="87" y="32" text-anchor="middle" font-size="10" fill="${C.blueD}">4b+0LP=4 → sp³</text><rect x="192" y="0" width="175" height="42" rx="8" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/><text x="279" y="16" text-anchor="middle" font-size="11" font-weight="500" fill="${C.coralD}">NH₃</text><text x="279" y="32" text-anchor="middle" font-size="10" fill="${C.coralD}">3b+1LP=4 → sp³</text><rect x="384" y="0" width="176" height="42" rx="8" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/><text x="472" y="16" text-anchor="middle" font-size="11" font-weight="500" fill="${C.coralD}">H₂O</text><text x="472" y="32" text-anchor="middle" font-size="10" fill="${C.coralD}">2b+2LP=4 → sp³</text><rect x="0" y="50" width="560" height="20" rx="4" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/><text x="280" y="64" text-anchor="middle" font-size="10" font-weight="500" fill="${C.amberD}">Shape = what you see. Hybridization = what the orbitals did.</text></svg>`,
      },
      {
        id: 16, title: "Why hybridization matters",
        tag: "Concept",
        body: "Raw orbitals give mismatched bonds at wrong angles. Hybridization blends them into identical orbitals that match the symmetric shape we actually observe.",
        svg: `<svg viewBox="0 0 560 55" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="270" height="50" rx="8" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/><text x="135" y="18" text-anchor="middle" font-size="11" font-weight="500" fill="${C.coralD}">Without hybridization</text><text x="135" y="38" text-anchor="middle" font-size="10" fill="${C.coralD}">Bonds at 90° from raw p + 1 oddball s</text><rect x="290" y="0" width="270" height="50" rx="8" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="425" y="18" text-anchor="middle" font-size="11" font-weight="500" fill="${C.greenD}">With hybridization</text><text x="425" y="38" text-anchor="middle" font-size="10" fill="${C.greenD}">Identical orbitals, correct angles.</text></svg>`,
      },
    ],
  },
  {
    title: "5. Electron Configuration & the Periodic Table",
    entries: [
      {
        id: 17, title: "Reading the table = writing the config",
        tag: "Method",
        body: "The periodic table IS the filling order. Read left to right, top to bottom: s-block (2 cols) → f-block (14 cols, periods 6–7 only) → d-block (10 cols) → p-block (6 cols). Each block tells you what orbital type is filling.",
        svg: `<svg viewBox="0 0 560 100" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="70" height="36" rx="6" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/><text x="35" y="23" text-anchor="middle" font-size="11" font-weight="500" fill="${C.purpleD}">s (2)</text><text x="82" y="23" font-size="14" fill="${C.muted}">→</text><rect x="94" y="0" width="100" height="36" rx="6" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/><text x="144" y="23" text-anchor="middle" font-size="11" font-weight="500" fill="${C.coralD}">f (14)</text><text x="206" y="23" font-size="14" fill="${C.muted}">→</text><rect x="220" y="0" width="100" height="36" rx="6" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/><text x="270" y="23" text-anchor="middle" font-size="11" font-weight="500" fill="${C.amberD}">d (10)</text><text x="332" y="23" font-size="14" fill="${C.muted}">→</text><rect x="346" y="0" width="80" height="36" rx="6" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="386" y="23" text-anchor="middle" font-size="11" font-weight="500" fill="${C.greenD}">p (6)</text><text x="280" y="60" text-anchor="middle" font-size="10" fill="${C.muted}">f-block only appears in periods 6 and 7. Periods 1–3 are just s → p. Period 4–5: s → d → p.</text><rect x="0" y="72" width="560" height="24" rx="4" fill="#F1EFE8" stroke="#D3D1C7" stroke-width="0.5"/><text x="280" y="88" text-anchor="middle" font-size="10" fill="${C.text}">Example Pb (period 6, p-block): [Xe] 6s² → 4f¹⁴ → 5d¹⁰ → 6p²</text></svg>`,
      },
      {
        id: 18, title: "The n-lag rule: d is n−1, f is n−2",
        tag: "Memory trick",
        body: "d-block is always one shell behind the period. f-block is two behind. Think: the deeper the orbital type, the further it lags.",
        svg: `<svg viewBox="0 0 560 110" xmlns="http://www.w3.org/2000/svg"><rect x="0" y="0" width="560" height="30" rx="6" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/><text x="16" y="20" font-size="11" fill="${C.purpleD}"><tspan font-weight="500">s-block:</tspan> n = period number. Period 4 → 4s.</text><rect x="0" y="36" width="560" height="30" rx="6" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/><text x="16" y="56" font-size="11" fill="${C.amberD}"><tspan font-weight="500">d-block:</tspan> n − 1. Period 4 → 3d. Period 5 → 4d. Period 6 → 5d.</text><rect x="0" y="72" width="560" height="30" rx="6" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/><text x="16" y="92" font-size="11" fill="${C.coralD}"><tspan font-weight="500">f-block:</tspan> n − 2. Period 6 → 4f. Period 7 → 5f.</text></svg>`,
      },
      {
        id: 19, title: "Anomalous configs: half-filled and fully-filled d",
        tag: "Watch out",
        body: "Half-filled (d⁵) and fully-filled (d¹⁰) d-shells are extra stable. Cr and Cu steal one electron from the s-shell to reach those states. Same principle applies to f-shells but not tested in gen chem.",
        svg: `<svg viewBox="0 0 560 160" xmlns="http://www.w3.org/2000/svg"><text x="280" y="14" text-anchor="middle" font-size="10" fill="${C.muted}">Expected → actual (the s-shell donates 1 electron to complete d)</text><rect x="0" y="24" width="560" height="36" rx="6" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/><text x="16" y="38" font-size="11" font-weight="500" fill="${C.amberD}">Cr (Z=24): expect [Ar] 4s² 3d⁴</text><text x="16" y="54" font-size="11" fill="${C.amberD}">Actual: <tspan font-weight="500">[Ar] 4s¹ 3d⁵</tspan> — half-filled d is extra stable</text><rect x="0" y="68" width="560" height="36" rx="6" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/><text x="16" y="82" font-size="11" font-weight="500" fill="${C.amberD}">Cu (Z=29): expect [Ar] 4s² 3d⁹</text><text x="16" y="98" font-size="11" fill="${C.amberD}">Actual: <tspan font-weight="500">[Ar] 4s¹ 3d¹⁰</tspan> — fully-filled d is extra stable</text><rect x="0" y="112" width="560" height="36" rx="6" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/><text x="16" y="126" font-size="11" font-weight="500" fill="${C.coralD}">Au (Z=79): expect [Xe] 6s² 4f¹⁴ 5d⁹</text><text x="16" y="142" font-size="11" fill="${C.coralD}">Actual: <tspan font-weight="500">[Xe] 6s¹ 4f¹⁴ 5d¹⁰</tspan> — same d¹⁰ stability as Cu</text></svg>`,
      },
      {
        id: 20, title: "Periodic table block map",
        tag: "Reference",
        body: "The table color-coded by which orbital is filling. Purple = s-block (2 cols). Green = p-block (6 cols). Amber = d-block (10 cols, starts period 4). Coral = f-block (14 elements, periods 6–7, shown below main table).",
        svg: `<svg viewBox="0 0 560 340" xmlns="http://www.w3.org/2000/svg">
          <text x="30" y="14" font-size="10" font-weight="500" fill="${C.purple}">● s</text>
          <text x="70" y="14" font-size="10" font-weight="500" fill="${C.green}">● p</text>
          <text x="110" y="14" font-size="10" font-weight="500" fill="${C.amber}">● d</text>
          <text x="150" y="14" font-size="10" font-weight="500" fill="${C.coral}">● f</text>
          <text x="280" y="14" font-size="9" fill="${C.muted}">Numbers = period. Read left → right for filling order.</text>

          <text x="10" y="40" font-size="9" fill="${C.muted}">1</text>
          <rect x="24" y="26" width="32" height="20" rx="3" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/><text x="40" y="40" text-anchor="middle" font-size="8" fill="${C.purpleD}">1s</text>
          <rect x="504" y="26" width="32" height="20" rx="3" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/><text x="520" y="40" text-anchor="middle" font-size="8" fill="${C.purpleD}">1s</text>

          <text x="10" y="62" font-size="9" fill="${C.muted}">2</text>
          <rect x="24" y="48" width="64" height="20" rx="3" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/><text x="56" y="62" text-anchor="middle" font-size="8" fill="${C.purpleD}">2s</text>
          <rect x="344" y="48" width="192" height="20" rx="3" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="440" y="62" text-anchor="middle" font-size="8" fill="${C.greenD}">2p</text>

          <text x="10" y="84" font-size="9" fill="${C.muted}">3</text>
          <rect x="24" y="70" width="64" height="20" rx="3" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/><text x="56" y="84" text-anchor="middle" font-size="8" fill="${C.purpleD}">3s</text>
          <rect x="344" y="70" width="192" height="20" rx="3" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="440" y="84" text-anchor="middle" font-size="8" fill="${C.greenD}">3p</text>

          <text x="10" y="106" font-size="9" fill="${C.muted}">4</text>
          <rect x="24" y="92" width="64" height="20" rx="3" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/><text x="56" y="106" text-anchor="middle" font-size="8" fill="${C.purpleD}">4s</text>
          <rect x="96" y="92" width="240" height="20" rx="3" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/><text x="216" y="106" text-anchor="middle" font-size="8" fill="${C.amberD}">3d</text>
          <rect x="344" y="92" width="192" height="20" rx="3" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="440" y="106" text-anchor="middle" font-size="8" fill="${C.greenD}">4p</text>

          <text x="10" y="128" font-size="9" fill="${C.muted}">5</text>
          <rect x="24" y="114" width="64" height="20" rx="3" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/><text x="56" y="128" text-anchor="middle" font-size="8" fill="${C.purpleD}">5s</text>
          <rect x="96" y="114" width="240" height="20" rx="3" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/><text x="216" y="128" text-anchor="middle" font-size="8" fill="${C.amberD}">4d</text>
          <rect x="344" y="114" width="192" height="20" rx="3" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="440" y="128" text-anchor="middle" font-size="8" fill="${C.greenD}">5p</text>

          <text x="10" y="150" font-size="9" fill="${C.muted}">6</text>
          <rect x="24" y="136" width="64" height="20" rx="3" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/><text x="56" y="150" text-anchor="middle" font-size="8" fill="${C.purpleD}">6s</text>
          <rect x="96" y="136" width="240" height="20" rx="3" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/><text x="216" y="150" text-anchor="middle" font-size="8" fill="${C.amberD}">5d</text>
          <rect x="344" y="136" width="192" height="20" rx="3" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="440" y="150" text-anchor="middle" font-size="8" fill="${C.greenD}">6p</text>

          <text x="10" y="172" font-size="9" fill="${C.muted}">7</text>
          <rect x="24" y="158" width="64" height="20" rx="3" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/><text x="56" y="172" text-anchor="middle" font-size="8" fill="${C.purpleD}">7s</text>
          <rect x="96" y="158" width="240" height="20" rx="3" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/><text x="216" y="172" text-anchor="middle" font-size="8" fill="${C.amberD}">6d</text>
          <rect x="344" y="158" width="192" height="20" rx="3" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/><text x="440" y="172" text-anchor="middle" font-size="8" fill="${C.greenD}">7p</text>

          <text x="96" y="198" font-size="9" fill="${C.muted}">f-block (pulled out below):</text>
          <rect x="96" y="204" width="440" height="20" rx="3" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/><text x="316" y="218" text-anchor="middle" font-size="8" fill="${C.coralD}">4f (La–Lu, period 6) — fills before 5d</text>
          <rect x="96" y="228" width="440" height="20" rx="3" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/><text x="316" y="242" text-anchor="middle" font-size="8" fill="${C.coralD}">5f (Ac–Lr, period 7) — fills before 6d</text>

          <rect x="0" y="264" width="560" height="64" rx="6" fill="#F1EFE8" stroke="#D3D1C7" stroke-width="0.5"/>
          <text x="280" y="282" text-anchor="middle" font-size="10" font-weight="500" fill="${C.text}">Period 6 filling order:</text>
          <text x="280" y="300" text-anchor="middle" font-size="10" fill="${C.muted}">6s² → 4f¹⁴ → 5d¹⁰ → 6p⁶</text>
          <text x="280" y="318" text-anchor="middle" font-size="9" fill="${C.muted}">d is always n−1. f is always n−2. That's why period 6 fills 4f (6−2) then 5d (6−1).</text>
        </svg>`,
      },
      {
        id: 21, title: "Periodic trends",
        tag: "Key fact",
        body: "Three trends that all follow from nuclear charge vs shielding. Know the direction for each.",
        svg: `<svg viewBox="0 0 560 130" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="560" height="36" rx="6" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/>
          <text x="16" y="14" font-size="11" font-weight="500" fill="${C.greenD}">Atomic radius: increases ↓ down, ← left</text>
          <text x="16" y="30" font-size="10" fill="${C.greenD}">More shells = bigger. Less nuclear pull = bigger. Cs is the largest.</text>
          <rect x="0" y="44" width="560" height="36" rx="6" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/>
          <text x="16" y="58" font-size="11" font-weight="500" fill="${C.purpleD}">Ionization energy: increases ↑ up, → right</text>
          <text x="16" y="74" font-size="10" fill="${C.purpleD}">Smaller atom + more nuclear pull = harder to remove e⁻. He is the highest.</text>
          <rect x="0" y="88" width="560" height="36" rx="6" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/>
          <text x="16" y="102" font-size="11" font-weight="500" fill="${C.amberD}">Electronegativity: increases ↑ up, → right</text>
          <text x="16" y="118" font-size="10" fill="${C.amberD}">Stronger pull on shared e⁻. F is the most electronegative. Same direction as IE.</text>
        </svg>`,
      },
    ],
  },
];

export default function StudyGuide() {
  const [collapsed, setCollapsed] = useState({});
  const toggle = (idx) => setCollapsed(p => ({ ...p, [idx]: !p[idx] }));
  const totalEntries = SECTIONS.reduce((s, sec) => s + sec.entries.length, 0);

  const tagColors = {
    "Key fact": { bg: C.purpleL, text: C.purpleD },
    "Key rule": { bg: C.greenL, text: C.greenD },
    "Concept": { bg: C.blueL, text: C.blueD },
    "Method": { bg: C.amberL, text: C.amberD },
    "Reference": { bg: "#F1EFE8", text: C.text },
    "Watch out": { bg: C.coralL, text: C.coralD },
    "Memory trick": { bg: C.amberL, text: C.amberD },
    "Decision tree": { bg: C.greenL, text: C.greenD },
  };

  return (
    <div style={{
      fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif",
      background: C.bg, color: C.text,
      padding: "36px 20px 80px",
      maxWidth: 740, margin: "0 auto",
      lineHeight: 1.6, minHeight: "100vh",
    }}>
      <header style={{ marginBottom: 40, borderBottom: `2px solid ${C.text}`, paddingBottom: 14 }}>
        <h1 style={{ fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: 26, letterSpacing: -0.5, margin: 0, color: "black" }}>
          Chemistry Final — Study Guide
        </h1>
        <p style={{ color: C.muted, fontSize: 13, marginTop: 4 }}>
          {totalEntries} entries · organized by topic
        </p>
      </header>

      {SECTIONS.map((section, si) => (
        <div key={si} style={{ marginBottom: 40 }}>
          <button
            onClick={() => toggle(si)}
            style={{
              display: "flex", alignItems: "center", gap: 8, width: "100%",
              background: "none", border: "none", borderBottom: `1px solid ${C.border}`,
              paddingBottom: 8, marginBottom: 16, cursor: "pointer", textAlign: "left",
            }}
          >
            <span style={{
              fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: 17,
              letterSpacing: -0.3, color: C.text, flex: 1,
            }}>{section.title}</span>
            <span style={{ fontSize: 12, color: C.muted }}>
              {collapsed[si] ? "▶" : "▼"} {section.entries.length}
            </span>
          </button>

          {!collapsed[si] && section.entries.map((entry) => {
            const tc = tagColors[entry.tag] || { bg: "#F1EFE8", text: C.text };
            return (
              <div key={entry.id} style={{
                background: C.card, border: `1px solid ${C.border}`,
                borderRadius: 10, padding: "18px 18px 14px", marginBottom: 14,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
                  <span style={{
                    fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.5,
                    background: tc.bg, color: tc.text, padding: "2px 8px", borderRadius: 4,
                  }}>{entry.tag}</span>
                  <span style={{ fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: 14, flex: 1 }}>
                    {entry.title}
                  </span>
                </div>
                <p style={{ fontSize: 13, color: C.muted, marginBottom: 12, lineHeight: 1.5 }}>
                  {entry.body}
                </p>
                <div style={{ overflow: "auto" }}
                  dangerouslySetInnerHTML={{ __html: entry.svg }}
                />
              </div>
            );
          })}
        </div>
      ))}

      <div style={{
        borderTop: `1px dashed ${C.border}`, paddingTop: 20,
        color: C.muted, fontSize: 13, fontStyle: "italic", textAlign: "center",
      }}>
        Say "add this to the guide" to add new entries
      </div>
    </div>
  );
}
