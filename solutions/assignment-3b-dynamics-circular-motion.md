# Assignment 3-B — Newton's Laws, Equilibrium & Circular Dynamics

**Scope:** 8 Problems, 13 Questions. (Uses $g = 9.81\text{ m/s}^2$ unless noted.)

---

## Problem 1 (Questions 1–2): Accelerating Elevator

### Question 1 — Scale Reading in an Accelerating Elevator
- **Question Type:** Apparent Weight in Non-Inertial Frame
- **Constraints:** Normal weight $W = 565\text{ N}$, upward acceleration $a_y = +2.10\text{ m/s}^2$.
- **Formulas:** $m = W/g$, $N = m(g + a_y) = W\left(1 + \frac{a_y}{g}\right)$
- **Solution ($g = 9.81\text{ m/s}^2$):**
  $$m = \frac{565}{9.81} = 57.5943\text{ kg}$$
  $$N = 57.5943(9.81 + 2.10) = \mathbf{685.948\text{ N}}$$

### Question 2 — String Tension Holding a Package in the Elevator
- **Question Type:** Vertical Tension Under Upward Acceleration
- **Constraints:** $m = 2.45\text{ kg}$, $a_y = +2.10\text{ m/s}^2$, light (massless) vertical string.
- **Formulas:** $T - mg = ma_y \implies T = m(g + a_y)$
- **Solution ($g = 9.81\text{ m/s}^2$):**
  $$T = 2.45(9.81 + 2.10) = \mathbf{29.1795\text{ N}}$$

---

## Problem 2 (Question 3): Friction Force Stopping a Skater

### Question 3 — Uniform Deceleration on Rough Ice
- **Question Type:** Kinematics + Newton's 2nd Law
- **Constraints:** $m = 56.5\text{ kg}$, $v_0 = 2.40\text{ m/s}$, $v_f = 0$, $t = 3.52\text{ s}$, uniform deceleration on horizontal surface.
- **Formulas:** $a = \frac{v_f - v_0}{t}$, $f = m|a|$
- **Solution:**
  $$|a| = \frac{2.40\text{ m/s}}{3.52\text{ s}} = 0.68182\text{ m/s}^2$$
  $$f = (56.5)(0.68182) = \mathbf{38.523\text{ N}} \quad (\text{Key: } 38.522\text{ N})$$

---

## Problem 3 (Questions 4–5): Net Force from a Velocity–Time Graph

### Shared Constraints
- $m = 4.15\text{ kg}$ cat moving along the $x$-axis.
- Piecewise-linear $v_x(t)$ graph:
  - $0 \to 2.0\text{ s}$: $v_x$ rises from $0$ to $8.0\text{ m/s}$ ($a_x = 4.0\text{ m/s}^2$)
  - $2.0 \to 6.0\text{ s}$: constant $v_x = 8.0\text{ m/s}$ ($a_x = 0$)
  - $6.0 \to 10.0\text{ s}$: $v_x$ rises from $8.0$ to $12.0\text{ m/s}$ ($a_x = 1.0\text{ m/s}^2$)

### Question 4 — Maximum Net Force on the Cat
- **Question Type:** Graphical Differentiation + Newton's 2nd Law
- **Formulas:** $F_{\text{net}} = ma_x = m\frac{\Delta v_x}{\Delta t}$
- **Solution:** Maximum slope occurs on $[0, 2.0\text{ s}]$:
  $$a_{\max} = \frac{8.0 - 0}{2.0 - 0} = 4.0\text{ m/s}^2 \implies F_{\max} = (4.15)(4.0) = \mathbf{16.6\text{ N}}$$

### Question 5 — Net Force at $t = 8.5\text{ s}$
- **Question Type:** Graphical Differentiation at Specific Instant
- **Solution:** $t = 8.5\text{ s}$ lies on the constant-slope segment $[6.0, 10.0\text{ s}]$:
  $$a(8.5) = \frac{12.0 - 8.0}{10.0 - 6.0} = 1.0\text{ m/s}^2 \implies F(8.5) = (4.15)(1.0) = \mathbf{4.15\text{ N}}$$

---

## Problem 4 (Question 6): Contact Force Between Two Pushing Boxes

### Question 6 — Force of Box A on Box B
- **Question Type:** Coupled Contact-Body Dynamics
- **Constraints:** Frictionless horizontal surface; $m_A = 19.0\text{ kg}$, $m_B = 8.0\text{ kg}$; horizontal push $F = 170\text{ N}$ applied to Box A.
- **Formulas:** $a = \frac{F}{m_A + m_B}$, $F_{A\text{ on }B} = m_B a$
- **Solution:**
  $$a = \frac{170}{19.0 + 8.0} = \frac{170}{27.0} = 6.2963\text{ m/s}^2$$
  $$F_{A\text{ on }B} = (8.0)(6.2963) = \mathbf{50.37\text{ N}}$$

---

## Problem 5 (Questions 7–8): Vertical Rocket with Time-Dependent Velocity

### Shared Constraints
- $m = 2580\text{ kg}$ (negligible fuel mass, no air resistance); $v(t) = At + Bt^2$.
- Initial conditions: $a(0) = 1.70\text{ m/s}^2$, $v(1.00) = 2.00\text{ m/s}$.

**Finding Constants $A$ and $B$:**
$$a(t) = \frac{dv}{dt} = A + 2Bt$$
- At $t = 0$: $a(0) = A = 1.70\text{ m/s}^2$.
- At $t = 1.00\text{ s}$: $v(1.00) = A(1.00) + B(1.00)^2 = 2.00 \implies B = 2.00 - 1.70 = 0.30\text{ m/s}^3$.

### Question 7 — Acceleration at $t = 4.00\text{ s}$
- **Question Type:** Calculus Kinematics
- **Solution:**
  $$a(4.00) = 1.70 + 2(0.30)(4.00) = 1.70 + 2.40 = \mathbf{4.1\text{ m/s}^2}$$

### Question 8 — Thrust Force at $t = 4.00\text{ s}$
- **Question Type:** Vertical Dynamics ($\sum F_y = F_{\text{thrust}} - mg = ma$)
- **Solution ($g = 9.81\text{ m/s}^2$):**
  $$F_{\text{thrust}} = m(a + g) = 2580(4.10 + 9.81) = 2580(13.91) = \mathbf{35{,}887.8\text{ N}}$$

---

## Problem 6 (Questions 9–10): RC Car Inside a Vertical Cylinder

### Shared Constraints
- $m = 1.52\text{ kg}$, constant speed $v = 12.0\text{ m/s}$, vertical circle radius $R = 5.00\text{ m}$.
- Centripetal force magnitude: $F_c = \frac{mv^2}{R} = \frac{(1.52)(12.0)^2}{5.00} = 43.776\text{ N}$.

### Question 9 — Normal Force at Bottom (Point A)
- **Question Type:** Vertical Circular Motion (Bottom)
- **Formulas:** $N_A - mg = \frac{mv^2}{R} \implies N_A = \frac{mv^2}{R} + mg$
- **Solution ($g = 9.81\text{ m/s}^2$):**
  $$N_A = 43.776 + (1.52)(9.81) = 43.776 + 14.9112 = \mathbf{58.687\text{ N}}$$

### Question 10 — Normal Force at Top (Point B)
- **Question Type:** Vertical Circular Motion (Top)
- **Formulas:** $N_B + mg = \frac{mv^2}{R} \implies N_B = \frac{mv^2}{R} - mg$
- **Solution:**
  - With $g = 9.80\text{ m/s}^2$: $N_B = 43.776 - (1.52)(9.80) = 43.776 - 14.896 = \mathbf{28.88\text{ N}}$
  - (With $g = 9.81\text{ m/s}^2$: $N_B = 28.865\text{ N}$.)

---

## Problem 7 (Question 11): 2D Static Equilibrium of a Suspended Truck Engine

### Question 11 — Tension in Vertical Cable B
- **Question Type:** 2D Concurrent Force Equilibrium (Knot FBD)
- **Constraints:** Engine mass $m = 429\text{ kg}$; Cable A horizontal (left) with $T_A = 721\text{ N}$; Cable B vertical (up); Cable D vertical (down, $T_D = mg$); Cable C angled $37.1^\circ$ from the vertical wall (down-right).
- **Formulas:**
  - Horizontal equilibrium at knot: $T_C\sin(37.1^\circ) = T_A$
  - Vertical equilibrium at knot: $T_B = T_D + T_C\cos(37.1^\circ) = mg + T_A\cot(37.1^\circ)$
- **Solution ($g = 9.81\text{ m/s}^2$):**
  $$T_C = \frac{721}{\sin(37.1^\circ)} = \frac{721}{0.60321} = 1195.28\text{ N}$$
  $$T_B = (429)(9.81) + (1195.28)\cos(37.1^\circ) = 4208.49 + 953.33 = \mathbf{5{,}161.8\text{ N}} \quad (\text{Key: } 5{,}162.47\text{ N})$$

---

## Problem 8 (Questions 12–13): Rotating Block on Two Strings

### Shared Geometry & Constraints
- $m = 4.00\text{ kg}$ block attached to vertical rod by two identical strings of length $L = 1.25\text{ m}$, anchored $2.00\text{ m}$ apart vertically.
- Half-vertical separation: $h/2 = 1.00\text{ m}$.
- By Pythagoras, horizontal circular radius:
  $$R = \sqrt{1.25^2 - 1.00^2} = 0.750\text{ m}$$
- Angle $\theta$ each string makes with the **vertical** rod:
  $$\cos\theta = \frac{1.00}{1.25} = 0.800, \qquad \sin\theta = \frac{0.750}{1.25} = 0.600$$
- Upper string tension: $T_1 = 90.0\text{ N}$.

### Question 12 — Tension in the Lower Cord ($T_2$)
- **Question Type:** Vertical Equilibrium in Horizontal Circular Motion
- **Formulas:** $\sum F_y = T_1\cos\theta - T_2\cos\theta - mg = 0 \implies T_2 = T_1 - \frac{mg}{\cos\theta}$
- **Solution ($g = 9.80\text{ m/s}^2$):**
  $$T_2 = 90.0 - \frac{(4.00)(9.80)}{0.800} = 90.0 - 49.0 = \mathbf{41\text{ N}}$$

### Question 13 — Rotational Speed in Revolutions per Minute (rpm)
- **Question Type:** Radial Centripetal Dynamics + Unit Conversion ($\text{m/s} \to \text{rpm}$)
- **Formulas:**
  $$\sum F_r = (T_1 + T_2)\sin\theta = \frac{mv^2}{R} \implies v = \sqrt{\frac{(T_1 + T_2)R\sin\theta}{m}}$$
  $$\text{rpm} = \frac{v}{2\pi R} \times 60$$
- **Solution:**
  $$v = \sqrt{\frac{(90.0 + 41.0)(0.750)(0.600)}{4.00}} = \sqrt{\frac{58.95}{4.00}} = \sqrt{14.7375} = 3.8389\text{ m/s}$$
  $$\text{rpm} = \frac{3.8389}{2\pi(0.750)} \times 60 = \mathbf{48.88\text{ rpm}}$$
