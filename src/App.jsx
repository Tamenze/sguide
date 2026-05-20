import { useState } from "react";

const C = {
  bg: "#FAFAF7", card: "#FFFFFF", text: "#2C2C2A", muted: "#8A897F", faint: "#B4B2A9",
  border: "#DDD9CE", rule: "#ECEAE3",
  purple: "#6958D1", purpleL: "#EEEDFE", purpleD: "#3C3489",
  green: "#1A9E6F", greenL: "#E1F5EE", greenD: "#085041",
  amber: "#BA7517", amberL: "#FAEEDA", amberD: "#7A4D0A",
  coral: "#D85A30", coralL: "#FAECE7", coralD: "#993C1D",
  blue: "#378ADD", blueL: "#E6F1FB", blueD: "#0C447C",
};

/* ═══════ CONCEPT ENTRIES — grouped by topic, chapter order ═══════ */
const SECTIONS = [
  {
    title: "Atomic Structure & Units",
    entries: [
      { title: "Protons, neutrons, electrons", body: "Atomic number (Z) = protons = defines the element.\nNeutral atom: e⁻ = p⁺.\nIon: e⁻ = p⁺ − charge.\nMass number = p + n.\nAtomic mass on table = weighted average of isotopes.\nIsotopes = same protons, different neutrons.",
        svg: `<svg viewBox="0 0 540 130" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="540" height="28" rx="6" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/>
          <text x="14" y="19" font-size="11" fill="${C.purpleD}"><tspan font-weight="500">Protons (p⁺):</tspan> atomic number Z. Defines the element. Can never change.</text>
          <rect x="0" y="34" width="540" height="28" rx="6" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/>
          <text x="14" y="53" font-size="11" fill="${C.greenD}"><tspan font-weight="500">Neutrons (n⁰):</tspan> mass number − atomic number. Different neutrons = isotope.</text>
          <rect x="0" y="68" width="540" height="28" rx="6" fill="${C.blueL}" stroke="${C.blue}" stroke-width="0.5"/>
          <text x="14" y="87" font-size="11" fill="${C.blueD}"><tspan font-weight="500">Electrons (e⁻):</tspan> neutral atom: e⁻ = p⁺. Cation: subtract. Anion: add.</text>
          <rect x="0" y="102" width="540" height="24" rx="6" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/>
          <text x="14" y="119" font-size="11" fill="${C.amberD}"><tspan font-weight="500">Mass number:</tspan> protons + neutrons. NOT on the periodic table (that's atomic mass).</text>
        </svg>` },
      { title: "Bond types", body: "Ionic: metal + nonmetal, transfer electrons.\nPolar covalent: 2 nonmetals, ΔEN 0.5–1.9.\nNonpolar covalent: identical atoms or ΔEN < 0.5.\n\nQuick ID without EN values:\nMetal + nonmetal = ionic.\nTwo of the same element = nonpolar covalent.\nTwo different nonmetals = probably polar covalent.",
        svg: `<svg viewBox="0 0 540 70" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="160" height="60" rx="8" fill="${C.coralL}" stroke="${C.coral}" stroke-width="1"/>
          <text x="80" y="22" text-anchor="middle" font-size="11" font-weight="600" fill="${C.coralD}">Ionic</text>
          <text x="80" y="38" text-anchor="middle" font-size="9" fill="${C.coralD}">ΔEN ≥ 1.9</text>
          <text x="80" y="52" text-anchor="middle" font-size="9" fill="${C.coralD}">metal + nonmetal</text>
          <rect x="190" y="0" width="160" height="60" rx="8" fill="${C.amberL}" stroke="${C.amber}" stroke-width="1"/>
          <text x="270" y="22" text-anchor="middle" font-size="11" font-weight="600" fill="${C.amberD}">Polar Covalent</text>
          <text x="270" y="38" text-anchor="middle" font-size="9" fill="${C.amberD}">ΔEN 0.5–1.9</text>
          <text x="270" y="52" text-anchor="middle" font-size="9" fill="${C.amberD}">2 diff nonmetals</text>
          <rect x="380" y="0" width="160" height="60" rx="8" fill="${C.greenL}" stroke="${C.green}" stroke-width="1"/>
          <text x="460" y="22" text-anchor="middle" font-size="11" font-weight="600" fill="${C.greenD}">Nonpolar Covalent</text>
          <text x="460" y="38" text-anchor="middle" font-size="9" fill="${C.greenD}">ΔEN < 0.5</text>
          <text x="460" y="52" text-anchor="middle" font-size="9" fill="${C.greenD}">same element</text>
        </svg>` },
      { title: "Sig figs quick rules", body: "All nonzero digits count.\nZeros between nonzero digits count.\nLeading zeros never count.\nTrailing zeros count only if there's a decimal point.\n\n0.30 g = 2 sig figs.\n300 = 1 sig fig.\n300. = 3 sig figs.\n\nMultiplication/division: answer has fewest sig figs of inputs.\nAddition/subtraction: answer has fewest decimal places of inputs.", svg: null },
      { title: "nm ↔ m conversion", body: "1 nm = 1 × 10⁻⁹ m.\nMultiply nm by 10⁻⁹ to get meters.\nDivide m by 10⁻⁹ (or multiply by 10⁹) to go the other way.\n\nAlways convert to meters before plugging into E = hc/λ since c is in m/s.", svg: null },
    ],
  },
  {
    title: "Energy Equations & Quantum Numbers",
    entries: [
      { title: "E = hν and E = hc/λ", body: "h = 6.626 × 10⁻³⁴ J·s.\nc = 3.00 × 10⁸ m/s.\nλ must be in meters.\n\nThese give energy of a single photon.\nHigher frequency = higher energy.\nShorter wavelength = higher energy.",
        svg: `<svg viewBox="0 0 540 50" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="250" height="44" rx="8" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="1"/>
          <text x="125" y="28" text-anchor="middle" font-size="16" font-weight="600" fill="${C.purpleD}">E = hν = hc / λ</text>
          <text x="290" y="16" font-size="10" fill="${C.muted}">h = 6.626 × 10⁻³⁴ J·s</text>
          <text x="290" y="32" font-size="10" fill="${C.muted}">c = 3.00 × 10⁸ m/s</text>
          <text x="290" y="48" font-size="10" fill="${C.muted}">λ must be in meters!</text>
        </svg>` },
      { title: "Bohr equation: ΔE = Rₕ(1/nᵢ² − 1/nf²)", body: "Rₕ = 2.18 × 10⁻¹⁸ J.\n\nAbsorption: nf > nᵢ → ΔE is positive (gained energy).\nEmission: nf < nᵢ → ΔE is negative (released energy).\n\nPositive = photon absorbed.\nNegative = photon emitted.",
        svg: `<svg viewBox="0 0 540 60" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="540" height="26" rx="5" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/>
          <text x="14" y="18" font-size="11" fill="${C.greenD}"><tspan font-weight="600">Absorption:</tspan> n=1 → n=3. nᵢ=1, nf=3. ΔE = Rₕ(1/1 − 1/9) = positive → photon IN</text>
          <rect x="0" y="32" width="540" height="26" rx="5" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/>
          <text x="14" y="50" font-size="11" fill="${C.coralD}"><tspan font-weight="600">Emission:</tspan> n=3 → n=1. nᵢ=3, nf=1. ΔE = Rₕ(1/9 − 1/1) = negative → photon OUT</text>
        </svg>` },
      { title: "Four quantum numbers", body: "n = principal (shell, 1, 2, 3…).\nl = angular momentum (0 to n−1: s=0, p=1, d=2, f=3).\nmₗ = magnetic (−l to +l, gives specific orbital).\nmₛ = spin (+½ or −½).\n\nNo two electrons can share all four numbers (Pauli).", svg: null },
      { title: "Subshell availability: d = n−1, f = n−2", body: "d orbitals first appear at n=3 (3d), but fill starting in period 4 (after 4s).\nf orbitals first appear at n=4 (4f), but fill starting in period 6 (after 6s).\n\nThe n-lag rule: the orbital exists at shell n, but fills in period n+1 (for d) or n+2 (for f).", svg: null },
    ],
  },
  {
    title: "Electron Configuration & Periodic Table",
    entries: [
      { title: "Reading the periodic table = writing the config", body: "The table IS the filling order. Read left→right, top→bottom:\ns-block (2 cols) → d-block (10 cols) → p-block (6 cols).\nf-block (14 cols, periods 6–7).\n\nEach block tells you what orbital type is filling.",
        svg: `<svg viewBox="0 0 560 370" xmlns="http://www.w3.org/2000/svg">
          <text x="30" y="14" font-size="10" font-weight="500" fill="${C.purple}">● s-block</text>
          <text x="100" y="14" font-size="10" font-weight="500" fill="${C.green}">● p-block</text>
          <text x="170" y="14" font-size="10" font-weight="500" fill="${C.amber}">● d-block</text>
          <text x="240" y="14" font-size="10" font-weight="500" fill="${C.coral}">● f-block</text>

          ${[1,2,3,4,5,6,7].map((p,i) => `<text x="4" y="${34+i*36}" font-size="9" fill="${C.muted}" font-weight="500">${p}</text>`).join("")}

          <!-- Period 1: 1s -->
          <rect x="20" y="22" width="54" height="28" rx="4" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/>
          <text x="47" y="40" text-anchor="middle" font-size="9" fill="${C.purpleD}" font-weight="500">1s²</text>

          <!-- Period 2: 2s 2p -->
          <rect x="20" y="58" width="54" height="28" rx="4" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/>
          <text x="47" y="76" text-anchor="middle" font-size="9" fill="${C.purpleD}" font-weight="500">2s²</text>
          <rect x="386" y="58" width="164" height="28" rx="4" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/>
          <text x="468" y="76" text-anchor="middle" font-size="9" fill="${C.greenD}" font-weight="500">2p⁶</text>

          <!-- Period 3: 3s 3p -->
          <rect x="20" y="94" width="54" height="28" rx="4" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/>
          <text x="47" y="112" text-anchor="middle" font-size="9" fill="${C.purpleD}" font-weight="500">3s²</text>
          <rect x="386" y="94" width="164" height="28" rx="4" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/>
          <text x="468" y="112" text-anchor="middle" font-size="9" fill="${C.greenD}" font-weight="500">3p⁶</text>

          <!-- Period 4: 4s 3d 4p -->
          <rect x="20" y="130" width="54" height="28" rx="4" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/>
          <text x="47" y="148" text-anchor="middle" font-size="9" fill="${C.purpleD}" font-weight="500">4s²</text>
          <rect x="112" y="130" width="264" height="28" rx="4" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/>
          <text x="244" y="148" text-anchor="middle" font-size="9" fill="${C.amberD}" font-weight="500">3d¹⁰</text>
          <rect x="386" y="130" width="164" height="28" rx="4" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/>
          <text x="468" y="148" text-anchor="middle" font-size="9" fill="${C.greenD}" font-weight="500">4p⁶</text>

          <!-- Period 5: 5s 4d 5p -->
          <rect x="20" y="166" width="54" height="28" rx="4" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/>
          <text x="47" y="184" text-anchor="middle" font-size="9" fill="${C.purpleD}" font-weight="500">5s²</text>
          <rect x="112" y="166" width="264" height="28" rx="4" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/>
          <text x="244" y="184" text-anchor="middle" font-size="9" fill="${C.amberD}" font-weight="500">4d¹⁰</text>
          <rect x="386" y="166" width="164" height="28" rx="4" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/>
          <text x="468" y="184" text-anchor="middle" font-size="9" fill="${C.greenD}" font-weight="500">5p⁶</text>

          <!-- Period 6: 6s 4f 5d 6p -->
          <rect x="20" y="202" width="54" height="28" rx="4" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/>
          <text x="47" y="220" text-anchor="middle" font-size="9" fill="${C.purpleD}" font-weight="500">6s²</text>
          <text x="90" y="220" font-size="8" fill="${C.coral}">→4f¹⁴</text>
          <rect x="112" y="202" width="264" height="28" rx="4" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/>
          <text x="244" y="220" text-anchor="middle" font-size="9" fill="${C.amberD}" font-weight="500">5d¹⁰</text>
          <rect x="386" y="202" width="164" height="28" rx="4" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/>
          <text x="468" y="220" text-anchor="middle" font-size="9" fill="${C.greenD}" font-weight="500">6p⁶</text>

          <!-- Period 7: 7s 5f 6d 7p -->
          <rect x="20" y="238" width="54" height="28" rx="4" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/>
          <text x="47" y="256" text-anchor="middle" font-size="9" fill="${C.purpleD}" font-weight="500">7s²</text>
          <text x="90" y="256" font-size="8" fill="${C.coral}">→5f¹⁴</text>
          <rect x="112" y="238" width="264" height="28" rx="4" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/>
          <text x="244" y="256" text-anchor="middle" font-size="9" fill="${C.amberD}" font-weight="500">6d¹⁰</text>
          <rect x="386" y="238" width="164" height="28" rx="4" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/>
          <text x="468" y="256" text-anchor="middle" font-size="9" fill="${C.greenD}" font-weight="500">7p⁶</text>

          <!-- f-block rows below -->
          <rect x="40" y="282" width="500" height="28" rx="4" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/>
          <text x="290" y="300" text-anchor="middle" font-size="9" fill="${C.coralD}" font-weight="500">4f¹⁴ — Lanthanides (Ce→Lu) · Period 6 · n−2 = 4</text>
          <rect x="40" y="316" width="500" height="28" rx="4" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/>
          <text x="290" y="334" text-anchor="middle" font-size="9" fill="${C.coralD}" font-weight="500">5f¹⁴ — Actinides (Th→Lr) · Period 7 · n−2 = 5</text>

          <text x="280" y="362" text-anchor="middle" font-size="9" fill="${C.muted}">Example: Pb (Z=82, period 6) → [Xe] 6s² 4f¹⁴ 5d¹⁰ 6p²</text>
        </svg>` },
      { title: "Anomalous configs: Cr, Cu, Au", body: "Half-filled and fully-filled d subshells are extra stable. One electron promotes from s to d.\n\nCr: [Ar]4s¹3d⁵ (not 4s²3d⁴).\nCu: [Ar]4s¹3d¹⁰ (not 4s²3d⁹).\nAu: [Xe]6s¹4f¹⁴5d¹⁰ (same d¹⁰ idea as Cu).\n\nW does NOT do this — don't assume all period 6 elements follow the pattern.",
        svg: `<svg viewBox="0 0 540 120" xmlns="http://www.w3.org/2000/svg">
          <text x="270" y="12" text-anchor="middle" font-size="9" fill="${C.muted}">Expected → actual (s donates 1e⁻ to complete d)</text>
          <rect x="0" y="20" width="540" height="28" rx="6" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/>
          <text x="14" y="32" font-size="10" font-weight="500" fill="${C.amberD}">Cr (Z=24): expect [Ar] 4s² 3d⁴</text>
          <text x="14" y="44" font-size="10" fill="${C.amberD}">Actual: <tspan font-weight="600">[Ar] 4s¹ 3d⁵</tspan> — half-filled d</text>
          <rect x="0" y="54" width="540" height="28" rx="6" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/>
          <text x="14" y="66" font-size="10" font-weight="500" fill="${C.amberD}">Cu (Z=29): expect [Ar] 4s² 3d⁹</text>
          <text x="14" y="78" font-size="10" fill="${C.amberD}">Actual: <tspan font-weight="600">[Ar] 4s¹ 3d¹⁰</tspan> — fully-filled d</text>
          <rect x="0" y="88" width="540" height="28" rx="6" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/>
          <text x="14" y="100" font-size="10" font-weight="500" fill="${C.coralD}">Au (Z=79): expect [Xe] 6s² 4f¹⁴ 5d⁹</text>
          <text x="14" y="112" font-size="10" fill="${C.coralD}">Actual: <tspan font-weight="600">[Xe] 6s¹ 4f¹⁴ 5d¹⁰</tspan> — same d¹⁰ as Cu</text>
        </svg>` },
      { title: "Ion configs: electrons leave 4s before 3d", body: "When forming a cation, remove electrons from the highest n first (4s before 3d).\n\nMn (Z=25): [Ar]4s²3d⁵.\nMn²⁺: [Ar]3d⁵ — the two 4s electrons leave first, d stays untouched.\n\nThis is the opposite of the filling order!", svg: null },
    ],
  },
  {
    title: "Periodic Trends",
    entries: [
      { title: "Atomic radius", body: "Increases going DOWN a group (more shells).\nDecreases going RIGHT across a period (more protons pulling electrons in, same shell).",
        svg: `<svg viewBox="0 0 540 100" xmlns="http://www.w3.org/2000/svg">
          <rect x="100" y="10" width="340" height="80" rx="8" fill="${C.blueL}" stroke="${C.blue}" stroke-width="0.5"/>
          <text x="270" y="36" text-anchor="middle" font-size="11" fill="${C.blueD}" font-weight="500">Atomic Radius</text>
          <text x="270" y="56" text-anchor="middle" font-size="10" fill="${C.blueD}">← smaller · · · period · · · larger →</text>
          <text x="270" y="76" text-anchor="middle" font-size="10" fill="${C.blueD}">↑ smaller · · · group · · · larger ↓</text>
          <text x="50" y="56" text-anchor="middle" font-size="18" fill="${C.blue}">→</text>
          <text x="490" y="56" text-anchor="middle" font-size="9" fill="${C.muted}">Fr = biggest</text>
        </svg>` },
      { title: "Electronegativity trend", body: "Increases going UP and to the RIGHT.\nFluorine is most electronegative (3.98). Francium is least.\nSame logic as ionization energy.\n\nWhy: smaller atoms hold onto electrons more tightly.", svg: null },
      { title: "Reactivity: metals vs nonmetals", body: "Metals: most reactive at bottom-left (Fr, Cs).\nThey LOSE electrons easily — more shells = easier to lose outermost e⁻.\n\nNonmetals: most reactive at top-right (F).\nThey GAIN electrons easily — small atom with strong pull.\n\nCs + water → violent explosion (loses 1e⁻ instantly).\nF + water → HF + O₂ (rips electrons from oxygen).", svg: null },
    ],
  },
  {
    title: "Lewis Structures",
    entries: [
      { title: "5-step method",  body: "The flowchart for drawing Lewis structures.",
        svg: `<svg viewBox="0 0 540 260" xmlns="http://www.w3.org/2000/svg">
          <rect x="20" y="0" width="500" height="40" rx="8" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="1"/>
          <text x="40" y="16" font-size="10" font-weight="600" fill="${C.purpleD}">STEP 1</text>
          <text x="40" y="32" font-size="10" fill="${C.purpleD}">Count total valence electrons. Adjust for charge (+subtract, −add).</text>

          <line x1="270" y1="40" x2="270" y2="52" stroke="${C.border}" stroke-width="1" stroke-dasharray="3,2"/>

          <rect x="20" y="52" width="500" height="40" rx="8" fill="${C.greenL}" stroke="${C.green}" stroke-width="1"/>
          <text x="40" y="68" font-size="10" font-weight="600" fill="${C.greenD}">STEP 2</text>
          <text x="40" y="84" font-size="10" fill="${C.greenD}">Draw skeleton: central atom (least EN, never H) bonded to outer atoms.</text>

          <line x1="270" y1="92" x2="270" y2="104" stroke="${C.border}" stroke-width="1" stroke-dasharray="3,2"/>

          <rect x="20" y="104" width="500" height="40" rx="8" fill="${C.amberL}" stroke="${C.amber}" stroke-width="1"/>
          <text x="40" y="120" font-size="10" font-weight="600" fill="${C.amberD}">STEP 3</text>
          <text x="40" y="136" font-size="10" fill="${C.amberD}">Subtract electrons used in bonds (2 per bond).</text>

          <line x1="270" y1="144" x2="270" y2="156" stroke="${C.border}" stroke-width="1" stroke-dasharray="3,2"/>

          <rect x="20" y="156" width="500" height="40" rx="8" fill="${C.coralL}" stroke="${C.coral}" stroke-width="1"/>
          <text x="40" y="172" font-size="10" font-weight="600" fill="${C.coralD}">STEP 4</text>
          <text x="40" y="188" font-size="10" fill="${C.coralD}">Distribute remaining e⁻ as lone pairs on outer atoms (octet first).</text>

          <line x1="270" y1="196" x2="270" y2="208" stroke="${C.border}" stroke-width="1" stroke-dasharray="3,2"/>

          <rect x="20" y="208" width="500" height="44" rx="8" fill="${C.blueL}" stroke="${C.blue}" stroke-width="1"/>
          <text x="40" y="224" font-size="10" font-weight="600" fill="${C.blueD}">STEP 5</text>
          <text x="40" y="240" font-size="10" fill="${C.blueD}">If central atom lacks octet, convert lone pairs to double/triple bonds.</text>
          <text x="40" y="252" font-size="9" fill="${C.blueD}">(This is how N₂ gets its triple bond — not enough e⁻ with singles only)</text>
        </svg>` },
      { title: "Ion electron counting", body: "Cation (e.g. NH₄⁺): subtract 1e⁻ per positive charge.\nAnion (e.g. CO₃²⁻): add 1e⁻ per negative charge.\n\nThis changes the total at step 1 — everything else proceeds the same.", svg: null },
      { title: "Lone pairs vs bonding pairs", body: "Bonding pair = shared between 2 atoms (a line in the structure).\nLone pair = belongs to 1 atom (dots).\n\nBoth count as electron groups for VSEPR, but lone pairs take up more space → they squeeze bond angles down.", svg: null },
      { title: "B and Be exceptions", body: "Boron is stable with 6 electrons (3 bonds, no lone pairs).\nBeryllium is stable with 4 electrons (2 bonds).\n\nThey don't need a full octet. Don't force double bonds onto B or Be just to reach 8.", svg: null },
    ],
  },
  {
    title: "VSEPR, Shapes & Hybridization",
    entries: [
      { title: "Drawing conventions", body: "Solid line (—) = bond in the plane of the page.\nWedge (▸) = bond coming toward you, out of the page.\nDash (┆) = bond going away from you, into the page.\nLone pairs shown as dots.\n\nThese conventions show the 3D arrangement on a 2D page.",
        svg: `<svg viewBox="0 0 540 60" xmlns="http://www.w3.org/2000/svg">
          <line x1="30" y1="30" x2="130" y2="30" stroke="${C.text}" stroke-width="2.5"/>
          <text x="80" y="54" text-anchor="middle" font-size="10" fill="${C.muted}">in plane</text>
          <polygon points="200,30 300,22 300,38" fill="${C.text}"/>
          <text x="250" y="54" text-anchor="middle" font-size="10" fill="${C.muted}">toward you</text>
          <line x1="370" y1="22" x2="470" y2="22" stroke="${C.text}" stroke-width="1.5" stroke-dasharray="6,4"/>
          <line x1="370" y1="30" x2="470" y2="30" stroke="${C.text}" stroke-width="1.5" stroke-dasharray="6,4"/>
          <line x1="370" y1="38" x2="470" y2="38" stroke="${C.text}" stroke-width="1.5" stroke-dasharray="6,4"/>
          <text x="420" y="54" text-anchor="middle" font-size="10" fill="${C.muted}">away from you</text>
        </svg>` },
      { title: "Angle memory tricks", body: "2 groups → 360/2 = 180°.\n3 groups → 360/3 = 120°.\n4 groups → ~109.5° (memorize this one).\n5 groups → equatorial 120° + axial 90°.\n6 groups → all 90°.\n\nEach lone pair squeezes angles down ~2-3° from ideal.", svg: null },
      { title: "Mistake I made: PCl₃ is NOT bent", body: "Called it bent but bent = 2 bonds + 2 LP.\nPCl₃ has 3 bonds + 1 LP = 4 groups = trigonal pyramidal.\n\nAlways find parent geometry FIRST (total groups), then subtract lone pairs.", svg: null },
      { title: "What hybridization does", body: "Atomic orbitals mix to form new, equivalent hybrid orbitals.\nThe superscript counts how many of each type combined (sp³ = 1 s + 3 p = 4 hybrid orbitals).\n\n2 groups = sp.\n3 groups = sp².\n4 groups = sp³.\n\nJust count groups → that's the hybridization.", svg: null },
    ],
  },
  {
    title: "IMFs & Solubility",
    entries: [
      { title: "How to classify a compound → its forces → its solubility", body: "Step 1: Metal + nonmetal (or polyatomic ion like NH₄⁺, SO₄²⁻) → ionic.\nStep 2: Nonmetal + nonmetal → covalent → polar or nonpolar?\nStep 3: Draw Lewis structure, find shape. Different elements bonded = polar bonds.\nStep 4: Does the shape cancel them?\n\nSymmetric + all same outer atoms = nonpolar (CO₂, BF₃, CCl₄, SF₆).\nLone pair on central atom OR mixed outer atoms = polar.",
        svg: `<svg viewBox="0 0 540 240" xmlns="http://www.w3.org/2000/svg">
          <text x="270" y="14" text-anchor="middle" font-size="10" font-weight="500" fill="${C.muted}">Classify the compound</text>
          <rect x="170" y="22" width="200" height="30" rx="6" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="1"/>
          <text x="270" y="42" text-anchor="middle" font-size="10" font-weight="500" fill="${C.purpleD}">What elements are bonded?</text>
          <line x1="220" y1="52" x2="120" y2="68" stroke="${C.border}" stroke-width="1" stroke-dasharray="3,2"/>
          <line x1="320" y1="52" x2="420" y2="68" stroke="${C.border}" stroke-width="1" stroke-dasharray="3,2"/>
          <rect x="20" y="68" width="200" height="30" rx="6" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/>
          <text x="120" y="88" text-anchor="middle" font-size="10" font-weight="500" fill="${C.coralD}">Metal + nonmetal → IONIC</text>
          <rect x="320" y="68" width="200" height="30" rx="6" fill="${C.blueL}" stroke="${C.blue}" stroke-width="0.5"/>
          <text x="420" y="88" text-anchor="middle" font-size="10" font-weight="500" fill="${C.blueD}">Nonmetal + nonmetal → COVALENT</text>
          <line x1="420" y1="98" x2="420" y2="112" stroke="${C.border}" stroke-width="1" stroke-dasharray="3,2"/>
          <rect x="320" y="112" width="200" height="24" rx="6" fill="${C.blueL}" stroke="${C.blue}" stroke-width="0.5"/>
          <text x="420" y="128" text-anchor="middle" font-size="9" fill="${C.blueD}">Draw Lewis → find shape → polar bonds?</text>
          <line x1="370" y1="136" x2="270" y2="152" stroke="${C.border}" stroke-width="1" stroke-dasharray="3,2"/>
          <line x1="470" y1="136" x2="470" y2="152" stroke="${C.border}" stroke-width="1" stroke-dasharray="3,2"/>
          <rect x="140" y="152" width="200" height="24" rx="6" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/>
          <text x="240" y="168" text-anchor="middle" font-size="9" font-weight="500" fill="${C.greenD}">Symmetric + same outers → NONPOLAR</text>
          <rect x="370" y="152" width="160" height="24" rx="6" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/>
          <text x="450" y="168" text-anchor="middle" font-size="9" font-weight="500" fill="${C.amberD}">LP or mixed outers → POLAR</text>
          <text x="270" y="196" text-anchor="middle" font-size="10" font-weight="500" fill="${C.muted}">Forces stack</text>
          <text x="14" y="214" font-size="9" fill="${C.text}">Everything → London. Polar → + dipole-dipole. H–F/O/N → + H-bonding. Ionic in solution → ion-dipole.</text>
          <text x="14" y="234" font-size="9" fill="${C.text}">Like dissolves like: ionic/polar → water, methanol. Nonpolar → hexane, toluene, CCl₄.</text>
        </svg>` },
      { title: "IMF strength ladder", body: "From weakest to strongest:\nLondon dispersion (all molecules)\n< dipole-dipole (polar molecules)\n< hydrogen bonding (H bonded to F, O, or N)\n< ion-dipole (ions in polar solvent)\n< ionic (ion-ion in crystal).\n\nStronger IMFs → higher boiling point.",
        svg: `<svg viewBox="0 0 540 130" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="100" height="24" rx="4" fill="${C.purpleL}" stroke="${C.purple}" stroke-width="0.5"/>
          <text x="50" y="16" text-anchor="middle" font-size="8" fill="${C.purpleD}" font-weight="500">London disp.</text>
          <text x="110" y="16" font-size="12" fill="${C.faint}">→</text>
          <rect x="120" y="0" width="100" height="24" rx="4" fill="${C.blueL}" stroke="${C.blue}" stroke-width="0.5"/>
          <text x="170" y="16" text-anchor="middle" font-size="8" fill="${C.blueD}" font-weight="500">Dipole-dipole</text>
          <text x="230" y="16" font-size="12" fill="${C.faint}">→</text>
          <rect x="240" y="0" width="100" height="24" rx="4" fill="${C.greenL}" stroke="${C.green}" stroke-width="0.5"/>
          <text x="290" y="16" text-anchor="middle" font-size="8" fill="${C.greenD}" font-weight="500">H-bonding</text>
          <text x="350" y="16" font-size="12" fill="${C.faint}">→</text>
          <rect x="360" y="0" width="80" height="24" rx="4" fill="${C.amberL}" stroke="${C.amber}" stroke-width="0.5"/>
          <text x="400" y="16" text-anchor="middle" font-size="8" fill="${C.amberD}" font-weight="500">Ion-dipole</text>
          <text x="450" y="16" font-size="12" fill="${C.faint}">→</text>
          <rect x="460" y="0" width="70" height="24" rx="4" fill="${C.coralL}" stroke="${C.coral}" stroke-width="0.5"/>
          <text x="495" y="16" text-anchor="middle" font-size="8" fill="${C.coralD}" font-weight="500">Ionic</text>
          <text x="0" y="44" font-size="9" fill="${C.muted}">weakest ──────────────────────────────────────────────────── strongest</text>
          <text x="0" y="64" font-size="9" fill="${C.text}">London: ALL molecules have this (bigger molecule = more). Dipole-dipole: polar molecules only.</text>
          <text x="0" y="80" font-size="9" fill="${C.text}">H-bond: H bonded to F/O/N — the H is almost a naked proton. Ion-dipole: ions dissolving in water.</text>
          <text x="0" y="96" font-size="9" fill="${C.text}">Ionic: NaCl crystal lattice (1465°C boiling point!).</text>
          <text x="0" y="118" font-size="9" fill="${C.amber}" font-weight="500">Key: boiling point tells you IMF strength. Higher BP = stronger IMFs holding molecules together.</text>
        </svg>` },
      { title: "Dipole = arrow pointing toward δ−", body: "A dipole is a separation of charge in a bond or molecule.\nThe arrow points from δ+ to δ− (toward the more electronegative atom).\n\nIf bond dipoles don't cancel (because of molecular geometry), the molecule is polar overall.", svg: null },
      { title: "Like dissolves like", body: "Polar dissolves polar.\nNonpolar dissolves nonpolar.\n\nWater (polar) dissolves NaCl (ionic → ion-dipole) and ethanol (polar, H-bonds).\nWater does NOT dissolve hexane (nonpolar).\nAcetone (nonpolar) removes nail polish (nonpolar).\n\nThis is also why oil and water don't mix.", svg: null },
      { title: "Soap", body: "Soap has a hydrophilic (polar) head and a hydrophobic (nonpolar) tail.\nThe nonpolar tail dissolves in grease/oil.\nThe polar head dissolves in water.\n\nThis bridges nonpolar dirt into polar water → washes it away.\nSoap is the exception to 'like dissolves like' — it cheats by being both.", svg: null },
    ],
  },
  {
    title: "Colligative Properties",
    entries: [
      { title: "Molality and colligative calculations", body: "Molality (m) = moles of solute ÷ kg of solvent.\n\nFreezing point depression: ΔTf = Kf × m.\nBoiling point elevation: ΔTb = Kb × m.\nFor water: Kf = 1.86, Kb = 0.51.\n\nNaCl → 2 particles (Na⁺ + Cl⁻).\nCaCl₂ → 3 particles (Ca²⁺ + 2Cl⁻).\nGlucose → 1 particle (doesn't dissociate).",
        svg: `<svg viewBox="0 0 540 80" xmlns="http://www.w3.org/2000/svg">
          <rect x="0" y="0" width="170" height="70" rx="8" fill="${C.blueL}" stroke="${C.blue}" stroke-width="1"/>
          <text x="85" y="20" text-anchor="middle" font-size="10" font-weight="600" fill="${C.blueD}">NaCl → i = 2</text>
          <text x="85" y="38" text-anchor="middle" font-size="9" fill="${C.blueD}">Na⁺ + Cl⁻</text>
          <text x="85" y="56" text-anchor="middle" font-size="9" fill="${C.blueD}">2 particles</text>
          <rect x="185" y="0" width="170" height="70" rx="8" fill="${C.amberL}" stroke="${C.amber}" stroke-width="1"/>
          <text x="270" y="20" text-anchor="middle" font-size="10" font-weight="600" fill="${C.amberD}">CaCl₂ → i = 3</text>
          <text x="270" y="38" text-anchor="middle" font-size="9" fill="${C.amberD}">Ca²⁺ + 2Cl⁻</text>
          <text x="270" y="56" text-anchor="middle" font-size="9" fill="${C.amberD}">3 particles</text>
          <rect x="370" y="0" width="170" height="70" rx="8" fill="${C.greenL}" stroke="${C.green}" stroke-width="1"/>
          <text x="455" y="20" text-anchor="middle" font-size="10" font-weight="600" fill="${C.greenD}">Glucose → i = 1</text>
          <text x="455" y="38" text-anchor="middle" font-size="9" fill="${C.greenD}">stays whole</text>
          <text x="455" y="56" text-anchor="middle" font-size="9" fill="${C.greenD}">1 particle</text>
        </svg>` },
    ],
  },
];

/* ═══════ MOLECULAR GEOMETRY FLASHCARDS — with proper 3D conventions ═══════ */
const SHAPES = [
  {
    name: "Linear", groups: 2, bonds: 2, lp: 0, angle: "180°",
    hybrid: "sp", ex: "CO₂, BeCl₂",
    desc: "Straight line. 2 groups, no lone pairs.",
    draw: () => (
      <svg viewBox="0 0 280 80" style={{ width: "100%", maxWidth: 280, overflow: "visible" }}>
        <circle cx="60" cy="40" r="16" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="60" y="44" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        <line x1="76" y1="40" x2="124" y2="40" stroke={C.text} strokeWidth="2.5" />
        <circle cx="140" cy="40" r="18" fill={C.purpleL} stroke={C.purple} strokeWidth="1" />
        <text x="140" y="44" textAnchor="middle" fontSize="10" fill={C.purple} fontWeight="600">C</text>
        <line x1="158" y1="40" x2="204" y2="40" stroke={C.text} strokeWidth="2.5" />
        <circle cx="220" cy="40" r="16" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="220" y="44" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        <text x="140" y="72" textAnchor="middle" fontSize="9" fill={C.muted}>180°</text>
      </svg>
    ),
  },
  {
    name: "Trigonal Planar", groups: 3, bonds: 3, lp: 0, angle: "120°",
    hybrid: "sp²", ex: "BF₃",
    desc: "Flat triangle. All atoms in the same plane.",
    draw: () => (
      <svg viewBox="0 0 260 160" style={{ width: "100%", maxWidth: 260, overflow: "visible" }}>
        {/* Central atom */}
        <circle cx="130" cy="80" r="18" fill={C.purpleL} stroke={C.purple} strokeWidth="1" />
        <text x="130" y="84" textAnchor="middle" fontSize="10" fill={C.purple} fontWeight="600">C</text>
        {/* Top — in plane */}
        <line x1="130" y1="62" x2="130" y2="24" stroke={C.text} strokeWidth="2.5" />
        <circle cx="130" cy="12" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="130" y="16" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        {/* Bottom-left — in plane */}
        <line x1="114" y1="92" x2="62" y2="130" stroke={C.text} strokeWidth="2.5" />
        <circle cx="50" cy="140" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="50" y="144" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        {/* Bottom-right — in plane */}
        <line x1="146" y1="92" x2="198" y2="130" stroke={C.text} strokeWidth="2.5" />
        <circle cx="210" cy="140" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="210" y="144" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        <text x="160" y="60" fontSize="9" fill={C.muted}>120°</text>
      </svg>
    ),
  },
  {
    name: "Bent (from 3 groups)", groups: 3, bonds: 2, lp: 1, angle: "~118°",
    hybrid: "sp²", ex: "SO₂, O₃",
    desc: "Like trigonal planar but 1 position is a lone pair.",
    draw: () => (
      <svg viewBox="0 0 260 140" style={{ width: "100%", maxWidth: 260, overflow: "visible" }}>
        <circle cx="130" cy="70" r="18" fill={C.purpleL} stroke={C.purple} strokeWidth="1" />
        <text x="130" y="74" textAnchor="middle" fontSize="10" fill={C.purple} fontWeight="600">C</text>
        {/* Left — in plane */}
        <line x1="114" y1="80" x2="62" y2="112" stroke={C.text} strokeWidth="2.5" />
        <circle cx="50" cy="120" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="50" y="124" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        {/* Right — in plane */}
        <line x1="146" y1="80" x2="198" y2="112" stroke={C.text} strokeWidth="2.5" />
        <circle cx="210" cy="120" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="210" y="124" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        {/* Lone pair — dots above */}
        <circle cx="124" cy="38" r="3" fill={C.coral} />
        <circle cx="136" cy="38" r="3" fill={C.coral} />
        <text x="130" y="28" textAnchor="middle" fontSize="8" fill={C.coral} fontWeight="500">LP</text>
        <text x="130" y="136" textAnchor="middle" fontSize="9" fill={C.muted}>~118°</text>
      </svg>
    ),
  },
  {
    name: "Tetrahedral", groups: 4, bonds: 4, lp: 0, angle: "109.5°",
    hybrid: "sp³", ex: "CH₄",
    desc: "3D shape. 2 bonds in plane, 1 wedge out, 1 dash back.",
    draw: () => (
      <svg viewBox="0 0 280 180" style={{ width: "100%", maxWidth: 280, overflow: "visible" }}>
        <circle cx="140" cy="90" r="18" fill={C.purpleL} stroke={C.purple} strokeWidth="1" />
        <text x="140" y="94" textAnchor="middle" fontSize="10" fill={C.purple} fontWeight="600">C</text>
        {/* Top-left — solid line (in plane) */}
        <line x1="126" y1="76" x2="80" y2="30" stroke={C.text} strokeWidth="2.5" />
        <circle cx="70" cy="20" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="70" y="24" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        {/* Top-right — solid line (in plane) */}
        <line x1="154" y1="76" x2="200" y2="30" stroke={C.text} strokeWidth="2.5" />
        <circle cx="210" cy="20" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="210" y="24" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        {/* Bottom-left — WEDGE (toward viewer) */}
        <polygon points="140,108 88,158 82,148" fill={C.text} />
        <circle cx="78" cy="160" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="78" y="164" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        <text x="64" y="136" fontSize="7" fill={C.muted} fontWeight="500">wedge</text>
        {/* Bottom-right — DASHED (away from viewer) */}
        {[0,1,2,3,4,5,6,7].map(i => (
          <line key={i}
            x1={140 + (i)*(62/8)} y1={108 + (i)*(50/8)}
            x2={140 + (i+0.5)*(62/8)} y2={108 + (i+0.5)*(50/8)}
            stroke={C.text} strokeWidth="2" />
        ))}
        <circle cx="210" cy="162" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="210" y="166" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        <text x="218" y="138" fontSize="7" fill={C.muted} fontWeight="500">dash</text>
        <text x="140" y="10" textAnchor="middle" fontSize="9" fill={C.muted}>109.5°</text>
      </svg>
    ),
  },
  {
    name: "Trigonal Pyramidal", groups: 4, bonds: 3, lp: 1, angle: "~107°",
    hybrid: "sp³", ex: "NH₃, PCl₃",
    desc: "Tetrahedral minus 1 bond → lone pair on top.",
    draw: () => (
      <svg viewBox="0 0 280 180" style={{ width: "100%", maxWidth: 280, overflow: "visible" }}>
        <circle cx="140" cy="70" r="18" fill={C.purpleL} stroke={C.purple} strokeWidth="1" />
        <text x="140" y="74" textAnchor="middle" fontSize="10" fill={C.purple} fontWeight="600">C</text>
        {/* Lone pair above */}
        <circle cx="134" cy="36" r="3" fill={C.coral} />
        <circle cx="146" cy="36" r="3" fill={C.coral} />
        <text x="140" y="26" textAnchor="middle" fontSize="8" fill={C.coral} fontWeight="500">LP</text>
        {/* Bottom center — solid line (in plane) */}
        <line x1="140" y1="88" x2="140" y2="140" stroke={C.text} strokeWidth="2.5" />
        <circle cx="140" cy="154" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="140" y="158" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        {/* Left — WEDGE (toward viewer) */}
        <polygon points="124,80 54,120 50,110" fill={C.text} />
        <circle cx="44" cy="124" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="44" y="128" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        <text x="44" y="100" fontSize="7" fill={C.muted} fontWeight="500">wedge</text>
        {/* Right — DASHED (away from viewer) */}
        {[0,1,2,3,4,5,6,7].map(i => (
          <line key={i}
            x1={156 + (i)*(70/8)} y1={80 + (i)*(40/8)}
            x2={156 + (i+0.5)*(70/8)} y2={80 + (i+0.5)*(40/8)}
            stroke={C.text} strokeWidth="2" />
        ))}
        <circle cx="236" cy="124" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="236" y="128" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        <text x="236" y="100" fontSize="7" fill={C.muted} fontWeight="500">dash</text>
        <text x="190" y="64" fontSize="9" fill={C.muted}>~107°</text>
      </svg>
    ),
  },
  {
    name: "Bent (from 4 groups)", groups: 4, bonds: 2, lp: 2, angle: "~104.5°",
    hybrid: "sp³", ex: "H₂O, H₂S",
    desc: "Tetrahedral minus 2 bonds → 2 lone pairs.",
    draw: () => (
      <svg viewBox="0 0 260 150" style={{ width: "100%", maxWidth: 260, overflow: "visible" }}>
        <circle cx="130" cy="80" r="18" fill={C.purpleL} stroke={C.purple} strokeWidth="1" />
        <text x="130" y="84" textAnchor="middle" fontSize="10" fill={C.purple} fontWeight="600">C</text>
        {/* Two lone pairs above */}
        <circle cx="118" cy="46" r="3" fill={C.coral} />
        <circle cx="128" cy="46" r="3" fill={C.coral} />
        <text x="123" y="36" textAnchor="middle" fontSize="8" fill={C.coral} fontWeight="500">LP</text>
        <circle cx="132" cy="46" r="3" fill={C.coral} />
        <circle cx="142" cy="46" r="3" fill={C.coral} />
        <text x="137" y="36" textAnchor="middle" fontSize="8" fill={C.coral} fontWeight="500">LP</text>
        {/* Left — solid line (in plane) */}
        <line x1="114" y1="92" x2="62" y2="126" stroke={C.text} strokeWidth="2.5" />
        <circle cx="50" cy="134" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="50" y="138" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        {/* Right — solid line (in plane) */}
        <line x1="146" y1="92" x2="198" y2="126" stroke={C.text} strokeWidth="2.5" />
        <circle cx="210" cy="134" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="210" y="138" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        <text x="130" y="146" textAnchor="middle" fontSize="9" fill={C.muted}>~104.5°</text>
      </svg>
    ),
  },
  {
    name: "Trigonal Bipyramidal", groups: 5, bonds: 5, lp: 0, angle: "90° + 120°",
    hybrid: "sp³d", ex: "PCl₅",
    desc: "3 in equatorial plane + 1 wedge up + 1 dash down.",
    draw: () => (
      <svg viewBox="0 0 280 210" style={{ width: "100%", maxWidth: 280, overflow: "visible" }}>
        <circle cx="140" cy="105" r="18" fill={C.purpleL} stroke={C.purple} strokeWidth="1" />
        <text x="140" y="109" textAnchor="middle" fontSize="10" fill={C.purple} fontWeight="600">C</text>
        {/* Left equatorial — solid */}
        <line x1="122" y1="105" x2="50" y2="105" stroke={C.text} strokeWidth="2.5" />
        <circle cx="36" cy="105" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="36" y="109" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        {/* Right equatorial — solid */}
        <line x1="158" y1="105" x2="230" y2="105" stroke={C.text} strokeWidth="2.5" />
        <circle cx="244" cy="105" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="244" y="109" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        {/* Bottom equatorial — solid */}
        <line x1="140" y1="123" x2="140" y2="170" stroke={C.text} strokeWidth="2.5" />
        <circle cx="140" cy="184" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="140" y="188" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        {/* Top axial — WEDGE */}
        <polygon points="140,87 134,20 146,20" fill={C.text} />
        <circle cx="140" cy="10" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="140" y="14" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        <text x="160" y="36" fontSize="7" fill={C.muted} fontWeight="500">wedge (axial)</text>
        {/* Bottom axial — DASHED (away from viewer) */}
        {[0,1,2,3,4,5,6].map(i => (
          <line key={i}
            x1={148 + (i)*(52/7)} y1={118 + (i)*(52/7)}
            x2={148 + (i+0.5)*(52/7)} y2={118 + (i+0.5)*(52/7)}
            stroke={C.text} strokeWidth="2" />
        ))}
        <circle cx="208" cy="178" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="208" y="182" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        <text x="224" y="164" fontSize="7" fill={C.muted} fontWeight="500">dash (axial)</text>
        <text x="172" y="196" fontSize="7" fill={C.muted} fontWeight="500">eq. 120°</text>
        <text x="76" y="76" fontSize="9" fill={C.muted}>ax. 90°</text>
      </svg>
    ),
  },
  {
    name: "Octahedral", groups: 6, bonds: 6, lp: 0, angle: "90°",
    hybrid: "sp³d²", ex: "SF₆",
    desc: "4 in a cross + 1 wedge toward you + 1 dash away.",
    draw: () => (
      <svg viewBox="0 0 280 210" style={{ width: "100%", maxWidth: 280, overflow: "visible" }}>
        <circle cx="140" cy="105" r="18" fill={C.purpleL} stroke={C.purple} strokeWidth="1" />
        <text x="140" y="109" textAnchor="middle" fontSize="10" fill={C.purple} fontWeight="600">C</text>
        {/* Top — solid */}
        <line x1="140" y1="87" x2="140" y2="30" stroke={C.text} strokeWidth="2.5" />
        <circle cx="140" cy="16" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="140" y="20" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        {/* Bottom — solid */}
        <line x1="140" y1="123" x2="140" y2="180" stroke={C.text} strokeWidth="2.5" />
        <circle cx="140" cy="194" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="140" y="198" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        {/* Left — solid */}
        <line x1="122" y1="105" x2="50" y2="105" stroke={C.text} strokeWidth="2.5" />
        <circle cx="36" cy="105" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="36" y="109" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        {/* Right — solid */}
        <line x1="158" y1="105" x2="230" y2="105" stroke={C.text} strokeWidth="2.5" />
        <circle cx="244" cy="105" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="244" y="109" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        {/* Front — WEDGE (toward viewer, diagonal) */}
        <polygon points="148,118 200,170 190,174" fill={C.text} />
        <circle cx="200" cy="178" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="200" y="182" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        <text x="216" y="164" fontSize="7" fill={C.muted} fontWeight="500">wedge</text>
        {/* Back — DASHED (away from viewer, diagonal) */}
        {[0,1,2,3,4,5,6].map(i => (
          <line key={i}
            x1={132 - (i)*(52/7)} y1={92 - (i)*(52/7)}
            x2={132 - (i+0.5)*(52/7)} y2={92 - (i+0.5)*(52/7)}
            stroke={C.text} strokeWidth="2" />
        ))}
        <circle cx="72" cy="32" r="14" fill={C.blueL} stroke={C.blue} strokeWidth="1" />
        <text x="72" y="36" textAnchor="middle" fontSize="10" fill={C.blue} fontWeight="600">A</text>
        <text x="50" y="50" fontSize="7" fill={C.muted} fontWeight="500">dash</text>
        <text x="176" y="80" fontSize="9" fill={C.muted}>all 90°</text>
      </svg>
    ),
  },
];

/* ═══════ APP ═══════ */
export default function StudyGuide() {
  const [tab, setTab] = useState("notes");
  const [open, setOpen] = useState({});
  const [flipped, setFlipped] = useState({});

  const toggle = (i) => setOpen(p => ({ ...p, [i]: !p[i] }));
  const toggleCard = (i) => setFlipped(p => ({ ...p, [i]: !p[i] }));

  return (
    <div style={{
      fontFamily: "'Newsreader', 'Georgia', serif",
      background: C.bg, color: C.text, padding: "40px 20px 80px",
      maxWidth: 700, margin: "0 auto", lineHeight: 1.65,
    }}>
      {/* Title — dark */}
      <h1 style={{
        fontFamily: "'Newsreader', 'Georgia', serif",
        fontSize: 32, fontWeight: 700, color: "#1A1A18",
        marginBottom: 4, letterSpacing: "-0.5px",
      }}>Areas to Review</h1>
      <p style={{ fontSize: 13, color: C.muted, marginBottom: 32, fontFamily: "'DM Sans', sans-serif" }}>
        Chemistry Final · Chapters 7–12
      </p>

      {/* Tabs */}
      <div style={{ display: "flex", gap: 0, marginBottom: 32, borderBottom: `2px solid ${C.border}` }}>
        {["notes", "flashcards"].map(t => (
          <button key={t} onClick={() => setTab(t)} style={{
            background: "none", border: "none", cursor: "pointer",
            padding: "10px 20px",
            fontSize: 13, fontWeight: 600, fontFamily: "'DM Sans', sans-serif",
            color: tab === t ? C.purple : C.muted,
            borderBottom: tab === t ? `2px solid ${C.purple}` : "2px solid transparent",
            marginBottom: -2,
          }}>{t === "notes" ? "Concept Notes" : "Shape Flashcards"}</button>
        ))}
      </div>

      {tab === "notes" && (
        <div>
          {SECTIONS.map((section, si) => (
            <div key={si} style={{ marginBottom: 24 }}>
              <button onClick={() => toggle(si)} style={{
                background: "none", border: "none", cursor: "pointer",
                display: "flex", alignItems: "center", gap: 8,
                width: "100%", textAlign: "left", padding: "8px 0",
              }}>
                <span style={{ fontSize: 11, color: C.faint, transition: "transform 0.2s", display: "inline-block", transform: open[si] ? "rotate(90deg)" : "rotate(0)" }}>▶</span>
                <span style={{ fontSize: 16, fontWeight: 600, color: C.text, fontFamily: "'Newsreader', 'Georgia', serif" }}>{section.title}</span>
                <span style={{ fontSize: 11, color: C.faint, fontFamily: "'DM Sans', sans-serif", marginLeft: "auto" }}>{section.entries.length} entries</span>
              </button>
              {open[si] && (
                <div style={{ display: "flex", flexDirection: "column", gap: 12, paddingLeft: 20, marginTop: 8 }}>
                  {section.entries.map((entry, ei) => (
                    <div key={ei} style={{
                      background: C.card, border: `1px solid ${C.border}`,
                      borderRadius: 10, padding: "16px 18px",
                    }}>
                      <div style={{ fontSize: 14, fontWeight: 600, color: C.text, marginBottom: 8, fontFamily: "'Newsreader', 'Georgia', serif" }}>{entry.title}</div>
                      <p style={{ fontSize: 12, color: C.muted, lineHeight: 1.7, margin: 0, fontFamily: "'DM Sans', sans-serif", whiteSpace: "pre-line" }}>{entry.body}</p>
                      {entry.svg && (
                        <div style={{ marginTop: 12, overflow: "auto" }} dangerouslySetInnerHTML={{ __html: entry.svg }} />
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === "flashcards" && (
        <div>
          <p style={{ fontSize: 12, color: C.muted, marginBottom: 16, fontFamily: "'DM Sans', sans-serif" }}>
            Tap a card to flip it. Front = shape with 3D drawing conventions (wedges, dashes). Back = name, angles, hybridization, groups, bonds, lone pairs.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {SHAPES.map((s, i) => (
              <div key={i} onClick={() => toggleCard(i)} style={{
                background: C.card, border: `1px solid ${C.border}`,
                borderRadius: 12, padding: "18px 16px", cursor: "pointer",
                userSelect: "none", minHeight: 160,
                display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center",
                boxShadow: flipped[i] ? `0 0 0 2px ${C.purple}` : "none",
                transition: "box-shadow 0.15s",
              }}>
                {!flipped[i] ? (
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, width: "100%" }}>
                    <div style={{ fontSize: 10, color: C.faint, fontWeight: 500, fontFamily: "'DM Sans', sans-serif" }}>CARD {i + 1}/{SHAPES.length} · tap to flip</div>
                    <div style={{ padding: "8px 0", display: "flex", justifyContent: "center", width: "100%" }}>{s.draw()}</div>
                    <div style={{ fontSize: 11, color: C.muted, fontStyle: "italic", fontFamily: "'DM Sans', sans-serif" }}>{s.desc}</div>
                  </div>
                ) : (
                  <div style={{ width: "100%", textAlign: "left" }}>
                    <div style={{ fontSize: 10, color: C.faint, fontWeight: 500, marginBottom: 10, fontFamily: "'DM Sans', sans-serif" }}>tap to flip back</div>
                    <div style={{ fontSize: 20, fontWeight: 700, color: C.purple, marginBottom: 12, fontFamily: "'Newsreader', 'Georgia', serif" }}>{s.name}</div>
                    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px 16px", fontFamily: "'DM Sans', sans-serif" }}>
                      {[["Bond angle(s)", s.angle], ["Hybridization", s.hybrid], ["Total groups", s.groups], ["Bonds", s.bonds], ["Lone pairs", s.lp], ["Example", s.ex]].map(([l, v], j) => (
                        <div key={j}><span style={{ fontSize: 10, color: C.muted, fontWeight: 500 }}>{l}</span><br /><span style={{ fontSize: 14, fontWeight: 600 }}>{v}</span></div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      <div style={{ borderTop: `1px dashed ${C.border}`, paddingTop: 18, marginTop: 28, color: C.faint, fontSize: 11, fontStyle: "italic", textAlign: "center", fontFamily: "'DM Sans', sans-serif" }}>
        Say "add to the guide" to queue new entries
      </div>
    </div>
  );
}
