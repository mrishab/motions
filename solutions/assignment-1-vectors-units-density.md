# Assignment 1 — Vectors, Unit Conversions, Scaling & Density

**Scope:** 5 Problems, 12 Questions.

---

## Problem 1 (Questions 1–5): 2D Vector Addition & Subtraction

### Shared Figure & Constraints
From the figure:
- $\vec{A}$: magnitude $8.00\text{ m}$, directed along the $-y$ axis ($270^\circ$ CCW from $+x$).
- $\vec{B}$: magnitude $15.0\text{ m}$, directed $30.0^\circ$ clockwise from the $+y$ axis ($90^\circ - 30.0^\circ = 60.0^\circ$ CCW from $+x$).
- (Vectors $\vec{C}$ and $\vec{D}$ appear in the figure as distractors and are not used in P1.)
- **Units:** SI units ($\text{m}$) for magnitudes; degrees counterclockwise (CCW) from the $+x$-axis for directions.

**Component Decomposition:**
$$A_x = 0\text{ m}, \qquad A_y = -8.00\text{ m}$$
$$B_x = 15.0\sin(30.0^\circ) = 7.500\text{ m}, \qquad B_y = 15.0\cos(30.0^\circ) = 12.9904\text{ m}$$

---

### Question 1 — P1(a): Magnitude of $\vec{A} + \vec{B}$
- **Question Type:** 2D Vector Addition (Magnitude)
- **Formulas:** $R_x = A_x + B_x$, $R_y = A_y + B_y$, $R = \sqrt{R_x^2 + R_y^2}$
- **Solution:**
  $$R_x = 0 + 7.500 = 7.500\text{ m}$$
  $$R_y = -8.00 + 12.9904 = 4.9904\text{ m}$$
  $$|\vec{A} + \vec{B}| = \sqrt{(7.500)^2 + (4.9904)^2} = \sqrt{56.25 + 24.9039} = \sqrt{81.1539} \approx \mathbf{9.009\text{ m}}$$

### Question 2 — P1(b): Direction of $\vec{A} + \vec{B}$
- **Question Type:** 2D Vector Addition (Direction)
- **Constraint:** Counterclockwise from $+x$-axis, in degrees.
- **Formulas:** $\theta = \tan^{-1}(R_y / R_x)$ (Quadrant I since $R_x > 0, R_y > 0$)
- **Solution:**
  $$\theta = \tan^{-1}\!\left(\frac{4.9904}{7.500}\right) = \tan^{-1}(0.66538) \approx \mathbf{33.64^\circ} \quad (\text{Key: } 33.637^\circ)$$

### Question 3 — P1(c): Magnitude of $\vec{A} - \vec{B}$
- **Question Type:** 2D Vector Subtraction (Magnitude)
- **Formulas:** $D_x = A_x - B_x$, $D_y = A_y - B_y$, $D = \sqrt{D_x^2 + D_y^2}$
- **Solution:**
  $$D_x = 0 - 7.500 = -7.500\text{ m}$$
  $$D_y = -8.00 - 12.9904 = -20.9904\text{ m}$$
  $$|\vec{A} - \vec{B}| = \sqrt{(-7.500)^2 + (-20.9904)^2} = \sqrt{56.25 + 440.596} = \sqrt{496.846} \approx \mathbf{22.29\text{ m}} \quad (\text{Key: } 22.289\text{ m})$$

### Question 4 — P1(d): Direction of $\vec{A} - \vec{B}$
- **Question Type:** 2D Vector Subtraction (Direction in Quadrant III)
- **Constraint:** Counterclockwise from $+x$-axis, in degrees.
- **Rule:** Both $D_x < 0$ and $D_y < 0$ place the vector in Quadrant III, so add $180^\circ$ to the reference angle.
- **Solution:**
  $$\theta_{\text{ref}} = \tan^{-1}\!\left(\frac{20.9904}{7.500}\right) = 70.338^\circ$$
  $$\theta = 180^\circ + 70.338^\circ \approx \mathbf{250.34^\circ} \quad (\text{Key: } 250.337^\circ)$$

### Question 5 — P1(e): Magnitude of $-\vec{A} - \vec{B}$
- **Question Type:** Vector Negation Symmetry
- **Rule:** $-\vec{A} - \vec{B} = -(\vec{A} + \vec{B})$, which reverses direction by $180^\circ$ without changing magnitude.
- **Solution:**
  $$|-\vec{A} - \vec{B}| = |-(\vec{A} + \vec{B})| = |\vec{A} + \vec{B}| \approx \mathbf{9.009\text{ m}} \quad (\text{Key: } 9.008\text{ m})$$

---

## Problem 2 (Question 6): Critical Mass Sphere Radius

### Question 6 — Neptunium-237 Sphere Radius
- **Question Type:** Density & Spherical Geometry with Unit Conversion
- **Constraints:** $m = 60\text{ kg}$, $\rho = 19.5\text{ g/cm}^3$; express radius in $10^{-2}\text{ m}$ ($\text{cm}$).
- **Formulas:** $V = \frac{m}{\rho}$, $V = \frac{4}{3}\pi r^3 \implies r = \left(\frac{3m}{4\pi\rho}\right)^{1/3}$
- **Solution:**
  1. Convert mass to grams: $m = 60\text{ kg} = 6.0\times 10^4\text{ g}$.
  2. Compute volume:
     $$V = \frac{6.0\times 10^4\text{ g}}{19.5\text{ g/cm}^3} = 3076.92\text{ cm}^3$$
  3. Solve for radius:
     $$r = \left(\frac{3 \times 3076.92}{4\pi}\right)^{1/3} = (734.56)^{1/3} \approx \mathbf{9.023\text{ cm}}$$

---

## Problem 3 (Questions 7–8): Dimensional Analysis & Space Station Volume

### Question 7 — P3(a): Annual Air Volume Breathed
- **Question Type:** Rate-to-Volume Dimensional Analysis
- **Constraints:** $500\text{ cm}^3/\text{breath}$, $15\text{ breaths/min}$, $1\text{ year} = 365\text{ days}$; express in kilo cubic meters ($\text{k(m)}^3 = 10^3\text{ m}^3$). (Prompt notes "Round answer to integer", though the recorded key is $3.942\text{ k(m)}^3$.)
- **Formulas:** $V = (\text{vol/breath})(\text{rate})(\text{time})$, $1\text{ m}^3 = 10^6\text{ cm}^3$
- **Solution:**
  $$V = 500\frac{\text{cm}^3}{\text{breath}} \times 15\frac{\text{breaths}}{\text{min}} \times 60\frac{\text{min}}{\text{h}} \times 24\frac{\text{h}}{\text{day}} \times 365\frac{\text{days}}{\text{yr}} = 3.942\times 10^9\text{ cm}^3$$
  $$V = \frac{3.942\times 10^9\text{ cm}^3}{10^6\text{ cm}^3/\text{m}^3} = 3942\text{ m}^3 = \mathbf{3.942\text{ k(m)}^3} \quad (\text{rounded to integer: } 4\text{ k(m)}^3)$$

### Question 8 — P3(b): Diameter of Spherical Space Station
- **Question Type:** Spherical Volume Inversion
- **Constraints:** SI units ($\text{m}$); round to integer.
- **Formulas:** $V = \frac{1}{6}\pi d^3 \implies d = \left(\frac{6V}{\pi}\right)^{1/3}$
- **Solution:**
  $$d = \left(\frac{6 \times 3942\text{ m}^3}{\pi}\right)^{1/3} = (7528.66)^{1/3} = 19.60\text{ m} \approx \mathbf{20\text{ m}}$$

---

## Problem 4 (Questions 9–11): Astrophysical Densities

### Reference Constants (Standard Textbook Values)
- Earth: $M_E = 5.972\times 10^{24}\text{ kg} = 5.972\times 10^{27}\text{ g}$, $R_E = 6.371\times 10^6\text{ m} = 6.371\times 10^8\text{ cm}$
- Sun: $M_\odot = 1.989\times 10^{30}\text{ kg} = 1.989\times 10^{33}\text{ g}$

### Question 9 — P4(a): Average Density of Earth
- **Question Type:** Density Calculation
- **Constraints:** Perfect sphere; units in $\text{g/cm}^3$.
- **Solution:**
  $$V_E = \frac{4}{3}\pi (6.371\times 10^8\text{ cm})^3 = 1.0832\times 10^{27}\text{ cm}^3$$
  $$\rho_E = \frac{5.972\times 10^{27}\text{ g}}{1.0832\times 10^{27}\text{ cm}^3} \approx \mathbf{5.514\text{ g/cm}^3}$$

### Question 10 — P4(b): White Dwarf Density
- **Question Type:** Density with SI Prefix Scaling ($\text{M} = 10^6$)
- **Constraints:** $M = M_\odot$, diameter $d = 15{,}000\text{ km} \implies r = 7500\text{ km} = 7.50\times 10^8\text{ cm}$; units in $\text{Mg/cm}^3$ ($10^6\text{ g/cm}^3$).
- **Solution:**
  $$V_{\text{WD}} = \frac{4}{3}\pi (7.50\times 10^8\text{ cm})^3 = 1.7671\times 10^{27}\text{ cm}^3$$
  $$\rho_{\text{WD}} = \frac{1.989\times 10^{33}\text{ g}}{1.7671\times 10^{27}\text{ cm}^3} = 1.1255\times 10^6\text{ g/cm}^3 \approx \mathbf{1.125\text{ Mg/cm}^3} \quad (\text{Key: } 1.124\text{ using } M_\odot = 1.988\times 10^{30}\text{ kg})$$

### Question 11 — P4(c): Neutron Star Density
- **Question Type:** Density with SI Prefix Scaling ($\text{P} = \text{Peta} = 10^{15}$)
- **Constraints:** $M = M_\odot$, diameter $d = 20\text{ km} \implies r = 10\text{ km} = 1.0\times 10^6\text{ cm}$; units in $\text{Pg/cm}^3$ ($10^{15}\text{ g/cm}^3$).
- **Solution:**
  $$V_{\text{NS}} = \frac{4}{3}\pi (1.0\times 10^6\text{ cm})^3 = 4.1888\times 10^{18}\text{ cm}^3$$
  $$\rho_{\text{NS}} = \frac{1.989\times 10^{33}\text{ g}}{4.1888\times 10^{18}\text{ cm}^3} = 4.748\times 10^{14}\text{ g/cm}^3 \approx \mathbf{0.475\text{ Pg/cm}^3} \quad (\text{Key: } 0.474)$$

---

## Problem 5 (Question 12): Shoulder Traction Force Vector Sum

### Question 12 — Magnitude of Equal Traction Pulls
- **Question Type:** Symmetric 2D Vector Resultant
- **Constraints:** $|\vec{A}| = |\vec{B}| = F$, each angled $32^\circ$ above/below horizontal; outward resultant $R_x = 12.0\text{ N}$; answer in $\text{N}$.
- **Rule:** Vertical components ($+F\sin 32^\circ$ and $-F\sin 32^\circ$) cancel by symmetry; horizontal components add.
- **Solution:**
  $$R_x = F\cos(32^\circ) + F\cos(32^\circ) = 2F\cos(32^\circ) = 12.0\text{ N}$$
  $$F = \frac{12.0}{2\cos(32^\circ)} = \frac{6.0}{0.84805} \approx \mathbf{7.075\text{ N}}$$
