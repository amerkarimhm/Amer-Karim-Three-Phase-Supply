# Amer Karim — Three-Phase Supply (التيار ثلاثي الأطوار)

An Arabic practical-electricity page: what a three-phase supply does to the voltage and current in a star connection and in a delta connection, and how the active, reactive and apparent power split for a given power factor. AC Circuits and Alternating Current cover a single phase; the three-phase relationships were the gap.

Live page: https://amerkarimhm.github.io/Amer-Karim-Three-Phase-Supply/

## What it does

**Card 1 — star.** With the three loads joined at a common point,

    V_phase = V_line / √3        I_phase = V_phase / R        I_line = I_phase
    P_total = 3 × V_phase × I_phase

The page reports the phase voltage, the phase current, the line current, the power in one phase and the total. The default 400 V across the lines with 20 Ω per phase gives 230.94 V per phase, 11.547 A and 8000 W.

**Card 2 — delta.** With each load connected between two lines,

    V_phase = V_line        I_phase = V_line / R        I_line = √3 × I_phase
    P_total = 3 × V_line × I_phase

The page reports the phase and line currents, the power per phase and the total, and how many times the star power that is for the same load. The default 400 V with 20 Ω per phase gives 20 A per phase, 34.641 A in the line and 24 000 W, exactly three times the star connection.

**Card 3 — power and power factor.** With cos φ the power factor,

    S = √3 × V_line × I_line        P = S × cos φ        Q = S × sin φ

The page reports the active power in kW, the apparent power in kVA and the reactive power in kvar. The default 400 V, 50 A and 0.85 gives 34.641 kVA, 29.445 kW and 18.248 kvar.

## Refusals (all in Arabic)

- A line voltage, a phase resistance or a line current of zero or less.
- A power factor of zero or less, or above one.
- Anything that is not a number.

## Limits

- The loads are pure resistance, so there is no power factor to give in the star and delta cards and the current is in phase with the voltage. A real motor load would need its impedance and its power factor.
- The supply is taken as balanced: equal voltages, equal loads, no neutral current. The page does not compute a neutral current for an unbalanced star.
- Line and phase are the only quantities used; there is no per-unit system, no sequence component and no harmonic content.
- Card 3 uses the line values directly, so it applies to a balanced load in either connection without needing to know which one.
- Everything is steady state. Starting currents, motor slip and the effect of switching are outside the page.

## Run it

    npm test

The suite runs on Node 18, 20 and 22 through GitHub Actions, and the page loads the same `lib.js` the tests load.

## Licence

MIT.