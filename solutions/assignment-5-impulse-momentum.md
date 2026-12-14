# Assignment 5 — Impulse, Linear Momentum & Collisions

**Scope:** 4 Problems, 14 Questions. (Uses $g = 9.81\text{ m/s}^2$.)

---

## Problem 1 (Questions 1–2): 2D Baseball Bat Impact

### Shared Constraints
- $m = 0.145\text{ kg}$, contact time $\Delta t = 1.85\text{ ms} = 1.85\times 10^{-3}\text{ s}$.
- Coordinate system: $+x$ right, $+y$ upward.
- Initial velocity: $v_{ix} = +30.0\text{ m/s}$, $v_{iy} = 0$.
- Final velocity (left at $30^\circ$ above horizontal, speed $38.0\text{ m/s}$):
  $$v_{fx} = -38.0\cos(30^\circ) = -32.90897\text{ m/s}, \qquad v_{fy} = +38.0\sin(30^\circ) = +19.00\text{ m/s}$$

### Question 1 — $x$-Component of Average Force
- **Question Type:** 2D Impulse–Momentum Theorem
- **Formulas:** $F_{\text{avg},x} = \frac{m(v_{fx} - v_{ix})}{\Delta t}$
- **Solution:**
  $$F_{\text{avg},x} = \frac{(0.145)(-32.90897 - 30.0)}{1.85\times 10^{-3}} = \frac{-9.12180}{0.00185} = \mathbf{-4{,}930.703\text{ N}} \quad (\text{Key: } -4{,}930.702)$$

### Question 2 — $y$-Component of Average Force
- **Formulas:** $F_{\text{avg},y} = \frac{m(v_{fy} - v_{iy})}{\Delta t}$
- **Solution:**
  $$F_{\text{avg},y} = \frac{(0.145)(19.00 - 0)}{1.85\times 10^{-3}} = \frac{2.755}{0.00185} = \mathbf{1{,}489.189\text{ N}}$$

---

## Problem 2 (Questions 3–5): Ballistic Pendulum

### Shared Constraints
- Bullet mass $m_b = 10.0\text{ g} = 0.0100\text{ kg}$, initial speed $v_b = 370\text{ m/s}$.
- Pendulum mass $m_p = 7.00\text{ kg}$ (initially at rest), cord length $L = 70.0\text{ cm}$ (not needed for height $h$).
- Combined mass after embedding: $M = m_b + m_p = 7.01\text{ kg}$.

### Question 3 — Initial Kinetic Energy of Bullet
- **Formulas:** $K_i = \frac{1}{2}m_b v_b^2$
- **Solution:**
  $$K_i = \frac{1}{2}(0.0100)(370)^2 = \mathbf{684.5\text{ J}}$$

### Question 4 — Kinetic Energy Immediately After Embedding
- **Question Type:** Completely Inelastic Collision (Momentum Conserved, KE Not Conserved)
- **Formulas:** $m_b v_b = (m_b + m_p)V \implies V = \frac{m_b v_b}{M}$, $K_f = \frac{1}{2}MV^2$
- **Solution:**
  $$V = \frac{(0.0100)(370)}{7.01} = 0.52782\text{ m/s}$$
  $$K_f = \frac{1}{2}(7.01)(0.52782)^2 = \mathbf{0.9765\text{ J}} \quad (\text{Key: } 0.9764)$$

### Question 5 — Vertical Height Risen by Pendulum
- **Question Type:** Post-Collision Conservation of Mechanical Energy
- **Formulas:** $K_f = Mgh \implies h = \frac{K_f}{Mg}$
- **Solution ($g = 9.81\text{ m/s}^2$):**
  $$h = \frac{0.97646}{(7.01)(9.81)} = \mathbf{0.0142\text{ m}}$$

---

## Problem 3 (Questions 6–9): 2D Vector Impulse on a Tennis Ball

### Shared Constraints
- Ball weight $W = 0.560\text{ N} \implies m = \frac{0.560}{9.81} = 0.0570846\text{ kg}$.
- Initial velocity: $\vec{v}_i = (20\hat{i} - 4\hat{j})\text{ m/s}$.
- Contact time $\Delta t = 3.00\text{ ms} = 3.00\times 10^{-3}\text{ s}$; constant net force $\vec{F} = (-380\hat{i} + 110\hat{j})\text{ N}$.

### Question 6 — $x$-Component of Impulse
- **Formulas:** $J_x = F_x \Delta t$
- **Solution:** $J_x = (-380)(0.00300) = \mathbf{-1.14\text{ N}\cdot\text{s}}$

### Question 7 — $y$-Component of Impulse
- **Formulas:** $J_y = F_y \Delta t$
- **Solution:** $J_y = (110)(0.00300) = \mathbf{0.33\text{ N}\cdot\text{s}}$

### Question 8 — $x$-Component of Final Velocity
- **Formulas:** $v_{fx} = v_{ix} + \frac{J_x}{m}$
- **Solution ($g = 9.81\text{ m/s}^2$):**
  $$v_{fx} = 20 + \frac{-1.14}{0.0570846} = 20 - 19.9704 = \mathbf{0.0296\text{ m/s}}$$

### Question 9 — $y$-Component of Final Velocity
- **Formulas:** $v_{fy} = v_{iy} + \frac{J_y}{m}$
- **Solution ($g = 9.81\text{ m/s}^2$):**
  $$v_{fy} = -4 + \frac{0.33}{0.0570846} = -4 + 5.7809 = \mathbf{1.781\text{ m/s}}$$

---

## Problem 4 (Questions 10–14): 2004 Prius Acceleration & Braking

### Shared Constraints
- Total weight of Prius + driver $= 3071\text{ lb}$ (the $150\text{ lb}$ driver is already included in $3071\text{ lb}$); conversion given: $1\text{ lb} = 0.454\text{ kg} \implies m = 3071 \times 0.454 = 1394.234\text{ kg}$.
- Initially at rest ($v_0 = 0$).
- $F_x(t)$ graph from $t = 0$ to $4.50\text{ s}$:
  - $[0, 1.50\text{ s}]$: constant $7500\text{ N}$
  - $[1.50, 3.00\text{ s}]$: linear ramp from $7500\text{ N}$ down to $3500\text{ N}$
  - $[3.00, 4.50\text{ s}]$: constant $3500\text{ N}$

### Question 10 — Impulse Applied from $t = 0$ to $4.50\text{ s}$
- **Question Type:** Graphical Impulse (Area under $F_x$–$t$)
- **Solution:**
  $$J = (7500)(1.50) + \frac{1}{2}(7500 + 3500)(1.50) + (3500)(1.50) = 11{,}250 + 8{,}250 + 5{,}250 = \mathbf{24{,}750\text{ N}\cdot\text{s}}$$

### Question 11 — Speed of Car at $t = 4.50\text{ s}$
- **Formulas:** $J = m(v - 0) \implies v = J/m$
- **Solution:**
  $$v = \frac{24{,}750}{1394.234} = \mathbf{17.752\text{ m/s}}$$

### Question 12 — Braking Time to Stop (Constraint: Use Kinematics)
- **Constraints:** Constant net braking force $B_x = -5200\text{ N}$; $v_f = 0$; use kinematics.
- **Formulas:** $a = \frac{B_x}{m}$, $v_f = v + at \implies t = -\frac{v}{a}$
- **Solution:**
  $$a = \frac{-5200}{1394.234} = -3.7296\text{ m/s}^2$$
  $$t = \frac{0 - 17.752}{-3.7296} = \mathbf{4.76\text{ s}}$$

### Question 13 — Work Done by Braking Force (Constraint: Use Energy)
- **Formulas:** $W_{\text{brake}} = \Delta K = 0 - \frac{1}{2}mv^2$
- **Solution (using $v = 17.752\text{ m/s}$):**
  $$W_{\text{brake}} = -\frac{1}{2}(1394.234)(17.752)^2 = \mathbf{-219{,}684.923\text{ J}}$$

### Question 14 — Stopping Distance (Constraint: Use Energy or Kinematics)
- **Formulas:** $W_{\text{brake}} = B_x d \implies d = \frac{W_{\text{brake}}}{B_x}$
- **Solution:**
  $$d = \frac{-219{,}684.923\text{ J}}{-5200\text{ N}} = \mathbf{42.247\text{ m}} \quad (\text{or via kinematics: } d = \frac{v + 0}{2}t = \frac{17.752}{2}(4.76) = 42.25\text{ m})$$
  *(Note: The quiz key displays `41.661`, which fell within Brightspace's numeric tolerance—likely from rounding $a$ to $-3.78\text{ m/s}^2$; the exact physics value is $42.25\text{ m}$.)*
