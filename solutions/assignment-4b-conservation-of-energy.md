# Assignment 4-B — Potential Energy & Conservation of Mechanical Energy

**Scope:** 4 Problems, 6 Questions. (Uses $g = 9.81\text{ m/s}^2$.)

---

## Problem 1 (Questions 1–2): Frictionless Loop-the-Loop Roller Coaster

### Shared Constraints & Geometry
- $m = 350\text{ kg}$, starts from rest ($v_A = 0$) at $h_A = 25.0\text{ m}$, frictionless track.
- Point B is the top of the circular loop at $h_B = 12.0\text{ m}$ above ground (bottom of loop touches ground $\implies$ loop diameter $= 12.0\text{ m}$, radius $R = 6.00\text{ m}$).
- (The $3.00\text{ m}$ first-dip clearance and $4.00\text{ m}$ middle-hill difference are irrelevant because energy is conserved and only $h_A, h_B, R$ matter.)

### Question 1 — Speed at Point B
- **Question Type:** Conservation of Mechanical Energy
- **Formulas:** $mgh_A = mgh_B + \frac{1}{2}mv_B^2 \implies v_B = \sqrt{2g(h_A - h_B)}$
- **Solution ($g = 9.81\text{ m/s}^2$):**
  $$v_B = \sqrt{2(9.81)(25.0 - 12.0)} = \sqrt{255.06} = \mathbf{15.97\text{ m/s}}$$

### Question 2 — Normal Force Pressed Against Track at Point B
- **Question Type:** Vertical Circular Motion + Energy Conservation
- **Formulas:** At top of inside loop, both gravity and track normal force point downward:
  $$N_B + mg = \frac{mv_B^2}{R} \implies N_B = m\left(\frac{v_B^2}{R} - g\right)$$
- **Solution ($g = 9.81\text{ m/s}^2$):**
  $$N_B = 350\left(\frac{255.06}{6.00} - 9.81\right) = 350(42.51 - 9.81) = 350(32.70) = \mathbf{11{,}445\text{ N}}$$

---

## Problem 2 (Question 3): Conservative Force from Potential Energy Function

### Question 3 — Force Between Two Hydrogen Atoms
- **Question Type:** Calculus Relation Between Conservative Force and Potential Energy
- **Constraints:** $U(x) = -C_6 x^{-6}$ with $C_6 = 4\times 10^{-12}\text{ N}\cdot\text{m}^7$; evaluate at $x = 2\text{ cm} = 0.02\text{ m}$.
- **Formulas:** $F_x = -\frac{dU}{dx}$
- **Solution:**
  $$F_x = -\frac{d}{dx}\!\left(-C_6 x^{-6}\right) = -6C_6 x^{-7} = -\frac{6C_6}{x^7}$$
  $$F_x(0.02) = -\frac{6(4\times 10^{-12})}{(0.02)^7} = -\frac{2.4\times 10^{-11}}{1.28\times 10^{-12}} = \mathbf{-18.75\text{ N}}$$
  *(Negative sign indicates an attractive force pulling the atoms together.)*

---

## Problem 3 (Question 4): Rocket Assisted by an Inclined Ramp

### Question 4 — Starting Distance Along Ramp
- **Question Type:** Generalized Work-Energy Theorem ($K_i + U_i + W_{\text{other}} = K_f + U_f$)
- **Constraints:** $m = 1500\text{ kg}$, starts from rest ($v_i = 0$) at distance $d$ up a $53^\circ$ ramp (initial height $h = d\sin 53^\circ$), reaches base ($h_f = 0$) with $v_f = 53.0\text{ m/s}$; constant forward thrust $F_{\text{thrust}} = 2000\text{ N}$ along ramp, constant friction $f = 500\text{ N}$ opposing motion.
- **Formulas:**
  $$mgh + (F_{\text{thrust}} - f)d = \frac{1}{2}mv_f^2 \implies d\left(mg\sin 53^\circ + F_{\text{thrust}} - f\right) = \frac{1}{2}mv_f^2$$
- **Solution ($g = 9.81\text{ m/s}^2$):**
  $$K_f = \frac{1}{2}(1500)(53.0)^2 = 2{,}106{,}750\text{ J}$$
  $$F_{\text{net,along}} = (1500)(9.81)\sin(53^\circ) + 2000 - 500 = 11{,}751.94 + 1500 = 13{,}251.94\text{ N}$$
  $$d = \frac{2{,}106{,}750}{13{,}251.94} = \mathbf{158.977\text{ m}} \quad (\text{Key: } 158.976\text{ m})$$

---

## Problem 4 (Questions 5–6): Package on Quarter-Circle Track & Horizontal Surface

### Shared Constraints
- $m = 0.200\text{ kg}$, released from rest at A ($y_A = R = 1.60\text{ m}$), reaches B ($y_B = 0$) at $v_B = 3.60\text{ m/s}$, slides $d = 3.00\text{ m}$ on level surface to stop at C ($v_C = 0$).

### Question 5 — Q4(a): Coefficient of Kinetic Friction on Horizontal Surface
- **Question Type:** Work-Energy Theorem on Level Surface
- **Formulas:** $W_f = \Delta K \implies -\mu_k mg\,d = 0 - \frac{1}{2}mv_B^2 \implies \mu_k = \frac{v_B^2}{2gd}$
- **Solution ($g = 9.81\text{ m/s}^2$):**
  $$\mu_k = \frac{(3.60)^2}{2(9.81)(3.00)} = \frac{12.96}{58.86} = \mathbf{0.220}$$

### Question 6 — Work Done by Friction Along Circular Arc A to B
- **Question Type:** Non-Conservative Work from Mechanical Energy Loss
- **Formulas:** $W_{f, A\to B} = E_B - E_A = \frac{1}{2}mv_B^2 - mgR$
- **Solution ($g = 9.81\text{ m/s}^2$):**
  $$K_B = \frac{1}{2}(0.200)(3.60)^2 = 1.2960\text{ J}$$
  $$U_A = (0.200)(9.81)(1.60) = 3.1392\text{ J}$$
  $$W_{f, A\to B} = 1.2960 - 3.1392 = \mathbf{-1.8432\text{ J}}$$
