# Assignment 4-A — Work, Work-Energy Theorem & Springs

**Scope:** 4 Problems, 13 Questions. (Uses $g = 9.81\text{ m/s}^2$.)

---

## Problem 1 (Questions 1–5): Work from a Force–Position Graph

### Shared Graph & Constraints
- $m = 2.0\text{ kg}$ model car moving along the $x$-axis.
- $F_x(x)$ piecewise graph:
  - $[0, 2.0\text{ m}]$: triangle from $(0, 0)$ to $(2, 2)$ $\implies \text{Area} = \frac{1}{2}(2)(2) = +2\text{ J}$
  - $[2.0, 3.0\text{ m}]$: rectangle of height $+2\text{ N}$ $\implies \text{Area} = (1)(2) = +2\text{ J}$
  - $[3.0, 4.0\text{ m}]$: $F_x = 0$ $\implies \text{Area} = 0\text{ J}$
  - $[4.0, 6.0\text{ m}]$: triangle below axis from $(4, 0)$ to $(6, -1)$ $\implies \text{Area} = \frac{1}{2}(2)(-1) = -1\text{ J}$
  - $[6.0, 7.0\text{ m}]$: $F_x = 0$ $\implies \text{Area} = 0\text{ J}$
- **Formula:** $W_{x_1 \to x_2} = \int_{x_1}^{x_2} F_x(x)\,dx$. Reversing limits negates the integral: $W_{b \to a} = -W_{a \to b}$.

### Question 1 — Work from $x = 0$ to $x = 3.0\text{ m}$
- **Solution:** $W = (+2) + (+2) = \mathbf{4\text{ J}}$

### Question 2 — Work from $x = 3.0\text{ m}$ to $x = 4.0\text{ m}$
- **Solution:** $F_x = 0$ on $[3.0, 4.0\text{ m}] \implies W = \mathbf{0\text{ J}}$

### Question 3 — Work from $x = 4.0\text{ m}$ to $x = 7.0\text{ m}$
- **Solution:** $W = \frac{1}{2}(6.0 - 4.0)(-1.0) + 0 = \mathbf{-1\text{ J}}$

### Question 4 — Work from $x = 0$ to $x = 7.0\text{ m}$
- **Solution:** $W = 4 + 0 + (-1) = \mathbf{3\text{ J}}$

### Question 5 — Work from $x = 7.0\text{ m}$ to $x = 2.0\text{ m}$ (Reverse Direction)
- **Constraint:** Moving in the **$-x$** direction reverses the sign of the integral.
- **Solution:**
  First compute forward work from $x = 2.0\text{ m}$ to $x = 7.0\text{ m}$:
  $$W_{2 \to 7} = W_{2 \to 3} + W_{3 \to 4} + W_{4 \to 7} = (+2) + 0 + (-1) = +1\text{ J}$$
  Therefore, moving backward from $7.0\text{ m}$ to $2.0\text{ m}$:
  $$W_{7 \to 2} = -W_{2 \to 7} = \mathbf{-1\text{ J}}$$

---

## Problem 2 (Questions 6–10): Package Sliding Down an Inclined Ramp

### Shared Constraints
- $m = 5.00\text{ kg}$, distance down ramp $d = 3.30\text{ m}$, incline angle $\theta = 24.0^\circ$, $\mu_k = 0.310$, $g = 9.81\text{ m/s}^2$.
- Normal force on incline: $N = mg\cos\theta = (5.00)(9.81)\cos(24.0^\circ) = 44.809\text{ N}$.

### Question 6 — Work Done by Friction
- **Formulas:** $W_f = -f_k d = -\mu_k mg\cos\theta \cdot d$
- **Solution:**
  $$W_f = -(0.310)(5.00)(9.81)\cos(24.0^\circ)(3.30) = \mathbf{-45.84\text{ J (N}\cdot\text{m)}}$$

### Question 7 — Work Done by Gravity
- **Formulas:** $W_g = (mg\sin\theta)d$ (positive since displacement is down the incline)
- **Solution:**
  $$W_g = (5.00)(9.81)\sin(24.0^\circ)(3.30) = \mathbf{65.836\text{ J}}$$

### Question 8 — Work Done by the Normal Force
- **Rule:** $\vec{N} \perp \vec{d} \implies \cos(90^\circ) = 0$.
- **Solution:** $W_N = \mathbf{0\text{ J}}$

### Question 9 — Total Work Done on the Package
- **Formulas:** $W_{\text{total}} = W_f + W_g + W_N$
- **Solution:**
  $$W_{\text{total}} = -45.840 + 65.836 + 0 = \mathbf{19.996\text{ J}}$$

### Question 10 — Final Speed at Bottom of Ramp
- **Constraints:** Initial speed $v_i = 3.20\text{ m/s}$.
- **Formulas:** Work-Energy Theorem: $W_{\text{total}} = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2 \implies v_f = \sqrt{v_i^2 + \frac{2W_{\text{total}}}{m}}$
- **Solution:**
  $$v_f = \sqrt{(3.20)^2 + \frac{2(19.9964)}{5.00}} = \sqrt{10.24 + 7.9986} = \sqrt{18.2386} = \mathbf{4.27\text{ m/s}}$$

---

## Problem 3 (Question 11): Spring-Launched Textbook with Friction

### Question 11 — Total Stopping Distance
- **Question Type:** Work-Energy Theorem (Spring + Kinetic Friction)
- **Constraints:** $m = 1.50\text{ kg}$, $k = 300\text{ N/m}$, initial compression $x_0 = 0.250\text{ m}$, horizontal tabletop $\mu_k = 0.30$; starts from rest ($K_i = 0$) and stops ($K_f = 0$).
- **Formulas:** $W_{\text{spring}} + W_f = \Delta K = 0 \implies \frac{1}{2}kx_0^2 - \mu_k mg\,d = 0 \implies d = \frac{kx_0^2}{2\mu_k mg}$
- **Solution ($g = 9.81\text{ m/s}^2$):**
  $$d = \frac{(300)(0.250)^2}{2(0.30)(1.50)(9.81)} = \frac{18.75}{8.829} = \mathbf{2.124\text{ m}} \quad (\text{Key: } 2.123\text{ m})$$

---

## Problem 4 (Questions 12–13): Block Compressing a Horizontal Spring

### Shared Constraints
- $m = 5.00\text{ kg}$, frictionless horizontal surface, massless spring with $k = 500\text{ N/m}$.
- Conservation of mechanical energy: $\frac{1}{2}mv_0^2 = \frac{1}{2}kx_{\max}^2$.

### Question 12 — Maximum Compression for $v_0 = 6.00\text{ m/s}$
- **Formulas:** $x_{\max} = v_0\sqrt{\frac{m}{k}}$
- **Solution:**
  $$x_{\max} = 6.00\sqrt{\frac{5.00}{500}} = 6.00(0.100) = \mathbf{0.6\text{ m}}$$

### Question 13 — Maximum Speed $v_0$ for $x_{\max} \le 0.500\text{ m}$
- **Formulas:** $v_0 = x_{\max}\sqrt{\frac{k}{m}}$
- **Solution:**
  $$v_0 = 0.500\sqrt{\frac{500}{5.00}} = 0.500(10.0) = \mathbf{5\text{ m/s}}$$
