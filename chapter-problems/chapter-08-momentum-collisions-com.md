# Chapter 8: Momentum, Impulse, Collisions & Center of Mass

**Source:** `Chapter_8 - Copy.pdf` (18 pages) — **13 unique problems**.

## Core Equations & Solving Framework
- **Linear momentum & impulse:** $\vec{p} = m\vec{v}$, $\vec{J} = \int_{t_1}^{t_2} \vec{F}(t)\,dt = \Delta\vec{p} = m(\vec{v}_f - \vec{v}_i)$
- **Conservation of momentum (isolated system, $\sum\vec{F}_{\text{ext}} = 0$):** $\sum m_i\vec{v}_{i,\text{before}} = \sum m_i\vec{v}_{i,\text{after}}$ (apply separately along $x$ and $y$)
- **1D Elastic Collision (target initially at rest):** $v_{1f} = \frac{m_1 - m_2}{m_1 + m_2}v_{1i}$, $v_{2f} = \frac{2m_1}{m_1 + m_2}v_{1i}$
- **2D Elastic Collision (equal masses, one at rest):** $\vec{v}_{1f}\perp\vec{v}_{2f}$ ($\theta_1 + \theta_2 = 90^\circ$) and $v_{1i}^2 = v_{1f}^2 + v_{2f}^2$
- **Center of Mass:** $\vec{r}_{\text{cm}} = \frac{\sum m_i\vec{r}_i}{\sum m_i}$, $\vec{v}_{\text{cm}} = \frac{\sum m_i\vec{v}_i}{\sum m_i}$

---

### Q8.1 — Time-Varying Impulse on a Stationary Mass (`p.2`)
**Given:** $m = 1.67\text{ kg}$ initially at rest; $F(t) = at - bt^2$ ($t$ in ms) with $a = 1500\text{ N/ms}$ and $b = 20\text{ N/ms}^2$ applied from $t = 0$ to $t = 2.74\text{ ms}$.  
**Find:** Final speed $v_f$.  
**Steps:**
1. Integrate $F(t)\,dt$ in milliseconds, then multiply by $10^{-3}\text{ s/ms}$ to get SI impulse ($\text{N}\cdot\text{s}$):
   $$J = 10^{-3}\left[\frac{a}{2}t^2 - \frac{b}{3}t^3\right]_0^{2.74} = 10^{-3}\left(750(2.74)^2 - \frac{20}{3}(2.74)^3\right) = 10^{-3}(5630.7 - 137.1) = 5.494\text{ N}\cdot\text{s}.$$
2. $v_f = \frac{J}{m} = \frac{5.494}{1.67} = 3.29 \approx \mathbf{3.3\text{ m/s}}$ (**A**).

---

### Q8.2 — 2D Elastic Cue Ball Collision (`p.3–4`)
**Given:** Equal-mass billiard balls ($m_1 = m_2$); cue ball strikes stationary ball at $v_{1i} = 5.57\text{ m/s}$, target ball leaves at $v_{2f} = 4.82\text{ m/s}$.  
**Find:** Cue ball's final speed $v_{1f}$ and angle between their final paths.  
**Steps:**
1. Kinetic energy conservation ($m_1 = m_2$): $v_{1i}^2 = v_{1f}^2 + v_{2f}^2$.
2. $v_{1f} = \sqrt{5.57^2 - 4.82^2} = \sqrt{31.02 - 23.23} = \mathbf{2.79\text{ m/s}}$.
3. For any equal-mass 2D elastic collision with one object initially at rest, the momentum triangle is a right triangle: angle $= \mathbf{90^\circ}$ (**A**).

---

### Q8.3 — 2D Completely Inelastic Intersection Collision (`p.5–6`)
**Given:** $900\text{ kg}$ car heading East at $15.0\text{ m/s}$ collides and sticks to $750\text{ kg}$ car heading North at $20.0\text{ m/s}$.  
**Find:** Final velocity (magnitude and direction).  
**Steps:**
1. Total mass $M = 900 + 750 = 1650\text{ kg}$.
2. $v_{fx} = \frac{900(15.0)}{1650} = 8.18\text{ m/s}$; $v_{fy} = \frac{750(20.0)}{1650} = 9.09\text{ m/s}$.
3. Speed: $v_f = \sqrt{8.18^2 + 9.09^2} = \mathbf{12.2\text{ m/s}}$.
4. Direction: $\theta = \arctan\left(\frac{9.09}{8.18}\right) = \mathbf{48.0^\circ\text{ North of East}}$.

---

### Q8.4 — Ballistic Spring Collision (`p.7`)
**Given:** $m = 8.0\text{ g} = 0.0080\text{ kg}$ bullet embeds in $M = 4.0\text{ kg}$ block attached to spring ($k = 2400\text{ N/m}$), compressing it $x = 8.7\text{ cm} = 0.087\text{ m}$.  
**Find:** Initial bullet speed $V$.  
**Steps:**
1. **Stage 2 (after impact, energy conservation):** $\frac{1}{2}(M+m)v_f^2 = \frac{1}{2}kx^2 \implies v_f = x\sqrt{\frac{k}{M+m}} = 0.087\sqrt{\frac{2400}{4.008}} = 2.129\text{ m/s}$.
2. **Stage 1 (impact, momentum conservation):** $mV = (M+m)v_f \implies V = \frac{4.008}{0.0080}(2.129) = 1066 \approx \mathbf{1100\text{ m/s}}$ (**A**).

---

### Q8.5 — 2D Explosion of a Moving Toy Bomb (`p.8–9`)
**Given:** $1.2\text{ kg}$ bomb moving at $0.50\text{ m/s}\;\hat{i}$ splits into fragment 1 ($0.40\text{ kg}$ at $-0.90\text{ m/s}\;\hat{j}$) and fragment 2 ($0.80\text{ kg}$).  
**Find:** (a) Direction of fragment 2; (b) energy released ($\Delta K$).  
**Steps:**
1. Momentum conservation:
   - $x$: $1.2(0.50) = 0.80 v_{2x} \implies v_{2x} = 0.75\text{ m/s}$.
   - $y$: $0 = 0.40(-0.90) + 0.80 v_{2y} \implies v_{2y} = +0.45\text{ m/s}$.
2. **(a)** $\theta = \arctan\left(\frac{0.45}{0.75}\right) = \mathbf{31^\circ}$ above the $+x$-axis.
3. **(b)** $v_{2f} = \sqrt{0.75^2 + 0.45^2} = 0.875\text{ m/s}$.
   - $K_i = \frac{1}{2}(1.2)(0.50)^2 = 0.150\text{ J}$.
   - $K_f = \frac{1}{2}(0.40)(0.90)^2 + \frac{1}{2}(0.80)(0.875)^2 = 0.162 + 0.306 = 0.468\text{ J}$.
   - $\Delta K = 0.468 - 0.150 = \mathbf{0.32\text{ J}}$.

---

### Q8.6 — Center of Mass of a Right-Triangle Wire (`p.10`)
**Given:** Uniform $60\text{ cm}$, $60\text{ g}$ wire ($1\text{ g/cm}$) bent into a $10\text{ cm}\times 24\text{ cm}\times 26\text{ cm}$ right triangle with legs along $+x$ ($24\text{ cm}$) and $+y$ ($10\text{ cm}$).  
**Find:** Coordinates $(x_{\text{cm}}, y_{\text{cm}})$.  
**Steps:**
1. Treat each straight segment as a point mass at its midpoint:
   - Bottom leg: $m_1 = 24\text{ g}$ at $(12, 0)\text{ cm}$
   - Vertical leg: $m_2 = 10\text{ g}$ at $(0, 5)\text{ cm}$
   - Hypotenuse: $m_3 = 26\text{ g}$ at $(12, 5)\text{ cm}$
2. $x_{\text{cm}} = \frac{24(12) + 10(0) + 26(12)}{60} = \frac{600}{60} = \mathbf{10\text{ cm}}$.
3. $y_{\text{cm}} = \frac{24(0) + 10(5) + 26(5)}{60} = \frac{180}{60} = \mathbf{3\text{ cm}}$ (**D**).

---

### Q8.7 — Center of Mass of Four Point Masses (`p.11`)
**Given:** $2\text{ kg}$ at $(2,0)$, $8\text{ kg}$ at $(0,3)$, $4\text{ kg}$ at $(3,5)$, $6\text{ kg}$ at $(5,2)$ (in meters).  
**Find:** $(x_{\text{cm}}, y_{\text{cm}})$.  
**Steps:**
1. Total mass $M = 2 + 8 + 4 + 6 = 20\text{ kg}$.
2. $x_{\text{cm}} = \frac{2(2) + 8(0) + 4(3) + 6(5)}{20} = \frac{46}{20} = \mathbf{2.3\text{ m}}$.
3. $y_{\text{cm}} = \frac{2(0) + 8(3) + 4(5) + 6(2)}{20} = \frac{56}{20} = \mathbf{2.8\text{ m}}$ (**E**).

---

### Q8.8 — Impulse of a Rebounding Ball (`p.12`)
**Given:** $m = 0.500\text{ kg}$ ball strikes a massive stone wall at $v_i = +20.0\text{ m/s}$ and rebounds with $70\%$ of its initial kinetic energy.  
**Find:** Magnitude of impulse $|\Delta p|$.  
**Steps:**
1. Rebound speed: $v_f = -\sqrt{0.70}\,v_i = -0.8367(20.0) = -16.73\text{ m/s}$.
2. $|\Delta p| = m|v_f - v_i| = 0.500|-16.73 - 20.0| = \mathbf{18.4\text{ kg}\cdot\text{m/s}}$ (**A**).

---

### Q8.9 — Equal-Mass Car & Truck Intersection Crash (`p.13`)
**Given:** Car (North) and equal-mass truck (East) lock together and move at $v_f = 28\text{ m/s}$ at $46^\circ$ North of East.  
**Find:** Initial speed of the car.  
**Steps:**
1. North ($y$) momentum conservation: $mv_{\text{car}} = (2m)v_f\sin 46^\circ$.
2. $v_{\text{car}} = 2(28)\sin 46^\circ = 40.3 \approx \mathbf{40\text{ m/s}}$ (**A**).

---

### Q8.10 — Impossible Collision Consistency Check (`p.14`)
**Given:** $9\text{ kg}$ at $+2.1\text{ m/s}$ and $3\text{ kg}$ at $-0.6\text{ m/s}$ allegedly both move at $+1.5\text{ m/s}$ after an isolated collision.  
**Find:** Assess the claim.  
**Steps:**
1. $p_i = 9(2.1) + 3(-0.6) = 18.9 - 1.8 = 17.1\text{ kg}\cdot\text{m/s}$.
2. $p_f = (9 + 3)(1.5) = 18.0\text{ kg}\cdot\text{m/s} \neq p_i$.
3. Momentum is not conserved — the collision is **physically impossible** (**E**).

---

### Q8.11 — Bent Uniform Wire Center of Mass (`p.15–16`)
**Given:** $20\text{ cm}$ uniform wire bent $90^\circ$ at its midpoint (two $10\text{ cm}$ legs along $+x$ and $+y$).  
**Find:** Distance from the corner to the center of mass.  
**Steps:**
1. Equal-mass legs have midpoints at $(5.0, 0)\text{ cm}$ and $(0, 5.0)\text{ cm}$.
2. $(x_{\text{cm}}, y_{\text{cm}}) = (2.5, 2.5)\text{ cm}$.
3. Distance from corner: $r_{\text{cm}} = \sqrt{2.5^2 + 2.5^2} = 3.54 \approx \mathbf{3.5\text{ cm}}$ (**B**).

---

### Q8.12 — Center-of-Mass Velocity of Two Gliders (`p.17`)
**Given:** $m_1 = 310\text{ g}$ at $+1.25\text{ m/s}$, $m_2 = 260\text{ g}$ at $-1.33\text{ m/s}$.  
**Find:** $v_{\text{cm}}$.  
**Steps:**
1. $v_{\text{cm}} = \frac{310(1.25) + 260(-1.33)}{310 + 260} = \frac{387.5 - 345.8}{570} = \mathbf{0.0732\text{ m/s}}$ (**B**).

---

### Q8.13 — Elastic Collision into a Hanging Pendulum (`p.18`, Ex 8.83)
**Given:** Mass $M$ moving at $v_0 = 4.00\text{ m/s}$ makes a 1D elastic collision with a stationary hanging bob of mass $3M$ on a string of length $L = 50.0\text{ cm} = 0.500\text{ m}$.  
**Find:** Maximum swing angle $\theta$ of the hanging bob.  
**Steps:**
1. **Stage 1 (1D elastic collision):** $v_{Bf} = \frac{2M}{M + 3M}v_0 = \frac{1}{2}(4.00) = 2.00\text{ m/s}$.
2. **Stage 2 (pendulum swing, energy conservation):** $\frac{1}{2}(3M)v_{Bf}^2 = (3M)gL(1 - \cos\theta)$.
3. $\cos\theta = 1 - \frac{v_{Bf}^2}{2gL} = 1 - \frac{4.00}{2(9.81)(0.500)} = 0.5923 \implies \theta = \mathbf{53.7^\circ}$.
