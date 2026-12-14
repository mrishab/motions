# Chapter 1: Units, Dimensional Analysis, and Vectors

Extracted from `Chapter-1.pdf` (15 unique problems).

---

## 1. Unit Conversions & Scientific Notation

### Q1.1 — Minutes to Seconds (`Ch 1, p. 5`)
**Problem:** Find the number of seconds in $3\text{ min}$.
**Steps:**
1. Identify the conversion factor: $1\text{ min} = 60\text{ s}$.
2. Multiply by the unit ratio that cancels minutes: $3\text{ min} \times \frac{60\text{ s}}{1\text{ min}}$.
**Answer:** $180\text{ s}$.

### Q1.2 — Walking Speed Conversion (`Ch 1, p. 6`)
**Problem:** If a person can walk $9\text{ km}$ in $1\text{ hour}$, how many meters can they walk in $1\text{ minute}$?
**Steps:**
1. Write initial rate: $v = \frac{9\text{ km}}{1\text{ h}}$.
2. Convert $\text{km} \to \text{m}$ ($\times 1000$) and $\text{h} \to \text{min}$ ($\div 60$): $v = 9 \times \frac{1000\text{ m}}{60\text{ min}}$.
**Answer:** $150\text{ m/min}$ ($150\text{ m}$ in one minute).

### Q1.3 — Gravity in Imperial Units (`Ch 1, p. 6`)
**Problem:** Local acceleration of gravity is approximately $9.8\text{ m/s}^2$. Convert to the imperial system ($\text{ft/s}^2$).
**Steps:**
1. Use $1\text{ m} = 3.28084\text{ ft}$ (or $1\text{ ft} = 0.3048\text{ m}$).
2. Multiply: $g = 9.8\text{ m/s}^2 \times 3.28084\text{ ft/m}$.
**Answer:** $32.2\text{ ft/s}^2$ (or $32\text{ ft/s}^2$ to 2 sig figs).

### Q1.4 — Scientific Notation (`Ch 1, p. 25`)
**Problem:** Express $0.0001776$ in scientific notation.
**Steps:**
1. Move the decimal point $4$ places to the right so the coefficient is between $1$ and $10$: $1.776$.
2. Moving right by $4$ gives exponent $-4$.
**Answer:** $1.776 \times 10^{-4}$ (**B**).

### Q1.5 — Mass Loss Rate Conversion (`Ch 1, p. 26`)
**Problem:** A person on a diet loses $1.6\text{ kg}$ in a week. How many $\mu\text{g/s}$ are lost?
**Steps:**
1. Convert mass: $1.6\text{ kg} = 1.6 \times 10^3\text{ g} = 1.6 \times 10^9\text{ }\mu\text{g}$.
2. Convert time: $1\text{ week} = 7 \times 24 \times 3600 = 604{,}800\text{ s}$.
3. Divide: $\frac{1.6 \times 10^9\text{ }\mu\text{g}}{604{,}800\text{ s}} = 2645.5\text{ }\mu\text{g/s}$.
**Answer:** $2.6 \times 10^3\text{ }\mu\text{g/s}$ (**A**).

---

## 2. Dimensional Analysis

### Q1.6 — Dimensions of $A, B, C$ (`Ch 1, p. 7`)
**Problem:** Determine the dimensions of $A, B,$ and $C$ in $\frac{vt}{F} = \frac{Ar}{\sqrt{a^3}} + 3\frac{Br^3}{v}e^{-2Ct^2}$, where $2$ is dimensionless, $3$ is in $\text{kg}$ ($[M]$), and $F, a, v, r, t$ are force, acceleration, velocity, radius, and time.
**Steps:**
1. Write base dimensions: $[F]=MLT^{-2}$, $[a]=LT^{-2}$, $[v]=LT^{-1}$, $[r]=L$, $[t]=T$.
2. Exponent of $e$ must be dimensionless: $[2Ct^2] = 1 \implies [C] = T^{-2}$.
3. Compute LHS dimension: $\left[\frac{vt}{F}\right] = \frac{(LT^{-1})(T)}{MLT^{-2}} = M^{-1}T^2$.
4. Equate first RHS term to LHS: $\frac{[A]L}{(LT^{-2})^{3/2}} = M^{-1}T^2 \implies [A]L^{-1/2}T^3 = M^{-1}T^2 \implies [A] = M^{-1}L^{1/2}T^{-1}$.
5. Equate second RHS term to LHS (with $[3]=M$ and $[e^{\cdots}]=1$): $\frac{M[B]L^3}{LT^{-1}} = M^{-1}T^2 \implies [B]ML^2T = M^{-1}T^2 \implies [B] = M^{-2}L^{-2}T$.
**Answer:** $[A] = M^{-1}L^{1/2}T^{-1}$, $[B] = M^{-2}L^{-2}T$, $[C] = T^{-2}$.

### Q1.7 — Dimensions of $3, 4,$ and $A$ (`Ch 1, pp. 8–9`)
**Problem:** Determine the dimensions of $3, 4,$ and $A$ in $r\sin(4vt) = (2r - 3t)^{1/2} A^2 \frac{F}{a^2 v}$, where $2$ is dimensionless and $F, a, v, r, t$ are force, acceleration, velocity, radius, and time.
**Steps:**
1. Argument of $\sin$ must be dimensionless: $[4vt] = 1 \implies [4](LT^{-1})(T) = 1 \implies [4] = L^{-1}$.
2. Terms subtracted inside $(2r - 3t)$ must share dimensions: $[3t] = [2r] = L \implies [3] = LT^{-1}$ (velocity).
3. Equate LHS ($[r\sin(\cdots)] = L$) to RHS: $L = L^{1/2}[A]^2 \frac{MLT^{-2}}{(LT^{-2})^2(LT^{-1})} = L^{1/2}[A]^2 M L^{-2} T^3$.
4. Solve for $[A]^2$: $[A]^2 = M^{-1}L^{5/2}T^{-3} \implies [A] = M^{-1/2}L^{5/4}T^{-3/2}$.
**Answer:** $[3] = LT^{-1}$, $[4] = L^{-1}$, $[A] = M^{-1/2}L^{5/4}T^{-3/2}$.

---

## 3. Scalars vs. Vectors & Conceptual Scenarios

### Q1.8 — Speed vs. Velocity Traffic Scenarios (`Ch 1, pp. 11–12`)
**Problem:** (Scenario 1) Pulled over on a one-way road with Speed Limit 55. (Scenario 2) Pulled over while driving at the speed limit on a highway. Why?
**Steps:**
1. Recall speed is a scalar (magnitude only), while velocity is a vector (magnitude + direction).
2. Scenario 1: Exceeding the speed limit (wrong magnitude) or wrong direction.
3. Scenario 2: Driving the wrong way into oncoming traffic — correct **speed** (scalar), wrong **direction** (velocity vector).
**Answer:** Scenario 1: Speeding (magnitude violation). Scenario 2: Driving in the wrong direction (velocity direction violation).

---

## 4. Vector Notation, Components & Operations

### Q1.9 — Writing Vectors in Component Notation (`Ch 1, p. 22`)
**Problem:** Write $\vec{C}, \vec{D}, \vec{E}, \vec{F}$ in $\hat{i}, \hat{j}$ notation from the figure:
(a) $C = 5\text{ m}$ at $30^\circ$ above $+x$ (Q1);
(b) $D = 8\text{ N}$ at $20^\circ$ below $-x$ (Q3);
(c) $E = 10\text{ cm}$ at $40^\circ$ above $-x$ (Q2);
(d) $F = 12\text{ m/s}$ at $50^\circ$ right of $-y$ (Q4).
**Steps:**
1. Determine quadrant signs $(x, y)$ from each arrow's direction.
2. Apply $\cos$ to the side adjacent to the labeled angle and $\sin$ to the opposite side:
   - $\vec{C} = (5\cos 30^\circ)\hat{i} + (5\sin 30^\circ)\hat{j} = 4.33\hat{i} + 2.50\hat{j}\text{ m}$.
   - $\vec{D} = -(8\cos 20^\circ)\hat{i} - (8\sin 20^\circ)\hat{j} = -7.52\hat{i} - 2.74\hat{j}\text{ N}$.
   - $\vec{E} = -(10\cos 40^\circ)\hat{i} + (10\sin 40^\circ)\hat{j} = -7.66\hat{i} + 6.43\hat{j}\text{ cm}$.
   - $\vec{F} = +(12\sin 50^\circ)\hat{i} - (12\cos 50^\circ)\hat{j} = 9.19\hat{i} - 7.71\hat{j}\text{ m/s}$.

### Q1.10 — Linear Combinations of $\vec{C}, \vec{D}, \vec{E}, \vec{F}$ (`Ch 1, p. 23`)
**Problem:** Treating all four vectors from Q1.9 as having units of meters, find magnitude and direction of (a) $\vec{A} = \vec{D} + \vec{F}$, (b) $\vec{B} = \vec{C} - \vec{E}$, (c) $\vec{G} = -(\vec{C} + 2\vec{D} - 3\vec{E} + 4\vec{F})$.
**Steps:**
1. Add/subtract $x$-components and $y$-components separately.
2. Compute magnitude $R = \sqrt{R_x^2 + R_y^2}$ and quadrant-adjusted angle $\theta = \text{atan2}(R_y, R_x)$.
   - (a) $\vec{A} = (-7.52+9.19)\hat{i} + (-2.74-7.71)\hat{j} = 1.67\hat{i} - 10.45\hat{j}\text{ m} \implies |\vec{A}| = 10.6\text{ m}$ at $-80.9^\circ$ ($279.1^\circ$ CCW from $+x$).
   - (b) $\vec{B} = (4.33-(-7.66))\hat{i} + (2.50-6.43)\hat{j} = 11.99\hat{i} - 3.93\hat{j}\text{ m} \implies |\vec{B}| = 12.6\text{ m}$ at $-18.1^\circ$ ($341.9^\circ$).
   - (c) Inner sum: $x = 4.33 + 2(-7.52) - 3(-7.66) + 4(9.19) = 49.03$, $y = 2.50 + 2(-2.74) - 3(6.43) + 4(-7.71) = -53.11$. Negating: $\vec{G} = -49.03\hat{i} + 53.11\hat{j}\text{ m} \implies |\vec{G}| = 72.3\text{ m}$ at $132.7^\circ$ CCW from $+x$.

### Q1.11 — Two-Leg Walk Displacement Direction (`Ch 1, p. 27`)
**Problem:** Walk $53\text{ m}$ north, then turn $60^\circ$ to your right and walk $45\text{ m}$. Find direction of displacement relative to east.
**Steps:**
1. Set $+x =$ East, $+y =$ North.
2. Leg 1: $\vec{d}_1 = 0\hat{i} + 53\hat{j}$.
3. Turning $60^\circ$ right from North means $60^\circ$ E of N ($30^\circ$ N of E): $\vec{d}_2 = 45\cos 30^\circ\hat{i} + 45\sin 30^\circ\hat{j} = 38.97\hat{i} + 22.50\hat{j}$.
4. Sum: $\vec{R} = 38.97\hat{i} + 75.50\hat{j}$.
5. Angle N of E: $\theta = \tan^{-1}(75.50 / 38.97) = 62.7^\circ$.
**Answer:** $63^\circ\text{ N of E}$ (**A**).

### Q1.12 — Components from Angle CW of $-y$ (`Ch 1, p. 28`)
**Problem:** $\vec{A}$ has magnitude $5.00$ and points $40.0^\circ$ clockwise from the $-y$ axis. Find $A_x, A_y$.
**Steps:**
1. $40.0^\circ$ clockwise from $-y$ lies in Quadrant III ($x < 0, y < 0$).
2. $A_x = -5.00\sin 40.0^\circ = -3.21$; $A_y = -5.00\cos 40.0^\circ = -3.83$.
**Answer:** $A_x = -3.21,\; A_y = -3.83$ (**C**).

### Q1.13 — CCW Angle from Components (`Ch 1, p. 29`)
**Problem:** $A_x = +3.90,\; A_y = -4.00$. Find angle CCW from $+x$-axis.
**Steps:**
1. Vector is in Quadrant IV ($x > 0, y < 0$).
2. Reference angle: $\alpha = \tan^{-1}(4.00/3.90) = 45.7^\circ$ below $+x$.
3. CCW from $+x$: $\theta = 360^\circ - 45.7^\circ = 314.3^\circ$.
**Answer:** $314^\circ$ (**A**).

### Q1.14 — Sum of Three Vectors (`Ch 1, p. 30`)
**Problem:** $\vec{A} = 75.0\text{ cm}$ at $30^\circ$ above $+x$; $\vec{B} = 25.0\text{ cm}$ along $-x$ (note slide typo labels $\vec{B}$ as $\vec{C}$ in text); $\vec{C} = 40.0\text{ cm}$ at $45^\circ$ below $-x$. Find components of each, sum components, and resultant magnitude/direction.
**Steps:**
1. (a) $A_x = 75\cos 30^\circ = 65\text{ cm}$, $A_y = 75\sin 30^\circ = 38\text{ cm}$.
2. (b) $B_x = -25\text{ cm}$, $B_y = 0$.
3. (c) $C_x = -40\cos 45^\circ = -28\text{ cm}$, $C_y = -40\sin 45^\circ = -28\text{ cm}$.
4. (d) $R_x = 64.95 - 25 - 28.28 = 11.7 \approx 12\text{ cm}$; $R_y = 37.5 + 0 - 28.28 = 9.2\text{ cm}$.
5. (e) $R = \sqrt{11.7^2 + 9.2^2} = 14.9 \approx 15\text{ cm}$; $\theta = \tan^{-1}(9.2/11.7) = 38^\circ$ above $+x$.
**Answer:** $15\text{ cm}$ at $38^\circ$ above $+x$-axis.

### Q1.15 — Finding Unknown Vector $\vec{C}$ (`Ch 1, p. 31`)
**Problem:** $|\vec{A}| = 18.0$ along $+y$, $|\vec{B}| = 12.0$ at $30.0^\circ$ right of $-y$. Find $\vec{C}$ so that $\vec{A} + \vec{B} + \vec{C} = -7.50\hat{i}$.
**Steps:**
1. Components: $\vec{A} = (0, 18.0)$; $\vec{B} = (12\sin 30^\circ, -12\cos 30^\circ) = (6.00, -10.39)$.
2. Solve $\vec{C} = \vec{R} - \vec{A} - \vec{B}$:
   - $C_x = -7.50 - 0 - 6.00 = -13.50$.
   - $C_y = 0 - 18.0 - (-10.39) = -7.61$.
3. Magnitude & Q3 angle: $C = \sqrt{(-13.50)^2 + (-7.61)^2} = 15.5$; $\theta = 180^\circ + \tan^{-1}(7.61/13.50) = 209.4^\circ$.
**Answer:** $15.5$ at $209^\circ$.

### Q1.16 — 3D Unit Vector Magnitude (`Ch 1, p. 32`)
**Problem:** Find $|\vec{A} - \vec{B} + \vec{C}|$ for $\vec{A} = \hat{i} + 4\hat{j} - \hat{k}$, $\vec{B} = 3\hat{i} - \hat{j} - 4\hat{k}$, $\vec{C} = -\hat{i} + \hat{j}$.
**Steps:**
1. Combine components: $x = 1 - 3 - 1 = -3$; $y = 4 - (-1) + 1 = 6$; $z = -1 - (-4) + 0 = 3$.
2. Magnitude: $\sqrt{(-3)^2 + 6^2 + 3^2} = \sqrt{9 + 36 + 9} = \sqrt{54} = 7.35$.
**Answer:** $7.35$ (**A**).

### Q1.17 — 2D Linear Combination Magnitude & Angle (`Ch 1, p. 33`)
**Problem:** $\vec{A} = -1\hat{i} - 2\hat{j}$, $\vec{B} = 3\hat{i} + 4\hat{j}$. Find magnitude and direction of $\vec{C} = 3\vec{A} + 2\vec{B}$.
**Steps:**
1. $C_x = 3(-1) + 2(3) = 3.00$; $C_y = 3(-2) + 2(4) = 2.00$.
2. Magnitude: $\sqrt{3^2 + 2^2} = \sqrt{13} = 3.61$.
3. Direction (Q1): $\theta = \tan^{-1}(2/3) = 33.7^\circ$ CCW from $+x$.
**Answer:** $3.61$ at $33.7^\circ$ CCW from $+x$ (**C**).
