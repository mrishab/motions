# Assignment 7 — Torque, Rotational Dynamics, Power & Rolling Motion

**Scope:** 5 Problems, 7 Questions. (Uses $g = 9.81\text{ m/s}^2$.)

---

## Problem 1 (Question 1): Net Torque on a Square Metal Plate

### Question 1 — Net Torque About Center $O$
- **Question Type:** 2D Rigid-Body Torque Summation
- **Constraints:** Square side $s = 0.180\text{ m}$ (half-side $s/2 = 0.090\text{ m}$); pivot at center $O$; CCW positive.
  - $F_1 = 18.0\text{ N}$ downward at top-right corner $\implies$ clockwise ($-$), lever arm $r_{\perp,1} = 0.090\text{ m}$.
  - $F_2 = 14.0\text{ N}$ downward at top-left corner $\implies$ counterclockwise ($+$), lever arm $r_{\perp,2} = 0.090\text{ m}$.
  - $F_3 = 15.5\text{ N}$ applied at bottom-right corner pointing up-right at $45^\circ$ above horizontal $\implies$ perpendicular to the diagonal from $O$ to the bottom-right corner! Diagonal distance $r_3 = \sqrt{0.090^2 + 0.090^2} = 0.090\sqrt{2}\text{ m}$, producing CCW ($+$) torque.
- **Formulas:** $\tau_{\text{net}} = \sum r_\perp F$
- **Solution:**
  $$\tau_1 = -(18.0)(0.090) = -1.620\text{ N}\cdot\text{m}$$
  $$\tau_2 = +(14.0)(0.090) = +1.260\text{ N}\cdot\text{m}$$
  $$\tau_3 = +(15.5)(0.090\sqrt{2}) = +1.9728\text{ N}\cdot\text{m}$$
  $$\tau_{\text{net}} = -1.620 + 1.260 + 1.9728 = \mathbf{1.61\text{ N}\cdot\text{m}}$$

---

## Problem 2 (Question 2): Constant Torque to Spin Up a Flywheel

### Question 2 — Required Constant Torque
- **Question Type:** Rotational Newton's 2nd Law ($\tau = I\alpha$)
- **Constraints:** $I = 1.10\text{ kg}\cdot\text{m}^2$, $\omega_0 = 0$, $\omega_f = 400\text{ rev/min} = 400 \times \frac{2\pi}{60} = 41.8879\text{ rad/s}$, $t = 8.00\text{ s}$.
- **Formulas:** $\alpha = \frac{\omega_f - \omega_0}{t}$, $\tau = I\alpha$
- **Solution:**
  $$\alpha = \frac{41.8879}{8.00} = 5.23599\text{ rad/s}^2$$
  $$\tau = (1.10)(5.23599) = \mathbf{5.7596\text{ N}\cdot\text{m}} \quad (\text{Key: } 5.7595)$$

---

## Problem 3 (Questions 3–4): Bowling Ball Rolling Up an Incline

### Shared Constraints
- Uniform solid sphere ($I_{\text{cm}} = \frac{2}{5}mR^2$), rolls without slipping ($a_{\text{cm}} = \alpha R$) up a ramp inclined at $\theta = 30^\circ$.
- Sign convention: **$+x$ is UP the incline**.
- Coupled translation & rotation equations (with static friction $f_s$ acting up the incline to oppose rolling deceleration):
  $$f_s - mg\sin\theta = ma_{\text{cm}}, \qquad -f_s R = I_{\text{cm}}\alpha = \left(\frac{2}{5}mR^2\right)\frac{a_{\text{cm}}}{R} \implies f_s = -\frac{2}{5}ma_{\text{cm}}$$

### Question 3 — Acceleration of Center of Mass
- **Formulas:** $a_{\text{cm}} = -\frac{g\sin\theta}{1 + I_{\text{cm}}/(mR^2)} = -\frac{5}{7}g\sin\theta$
- **Solution ($g = 9.81\text{ m/s}^2$):**
  $$a_{\text{cm}} = -\frac{5}{7}(9.81)\sin(30^\circ) = -\frac{5}{14}(9.81) = \mathbf{-3.504\text{ m/s}^2} \quad (\text{Key: } -3.503)$$

### Question 4 — Minimum Coefficient of Static Friction to Prevent Slipping
- **Formulas:** $f_s = \frac{2}{7}mg\sin\theta \le \mu_s N = \mu_s mg\cos\theta \implies \mu_{s,\min} = \frac{2}{7}\tan\theta$
- **Solution:**
  $$\mu_{s,\min} = \frac{2}{7}\tan(30^\circ) = \frac{2}{7}(0.57735) = \mathbf{0.1649}$$

---

## Problem 4 (Question 5): Electric Motor Output Torque

### Question 5 — Torque Developed by Motor
- **Question Type:** Rotational Power & Efficiency ($P = \tau\omega$)
- **Constraints:** Consumes $E_{\text{in}} = 9.22\text{ kJ} = 9220\text{ J}$ in $t = 1.00\text{ min} = 60.0\text{ s}$; $1/3$ lost to heat $\implies$ mechanical output fraction $= 2/3$; $\omega = 2500\text{ rpm} = 2500 \times \frac{2\pi}{60} = 261.7994\text{ rad/s}$.
- **Formulas:** $P_{\text{out}} = \frac{\frac{2}{3}E_{\text{in}}}{t}$, $\tau = \frac{P_{\text{out}}}{\omega}$
- **Solution:**
  $$P_{\text{out}} = \frac{\frac{2}{3}(9220)}{60.0} = 102.4444\text{ W}$$
  $$\tau = \frac{102.4444}{261.7994} = \mathbf{0.3913\text{ N}\cdot\text{m}}$$

---

## Problem 5 (Questions 6–7): Pivoted Bar with One Remaining End Ball

### Shared Constraints
- Thin uniform bar: $M = 3.50\text{ kg}$, $L = 60.0\text{ cm} = 0.600\text{ m}$, pivoted frictionlessly at its center ($r = L/2 = 0.300\text{ m}$).
- Right-hand ball detaches; left-hand ball ($m = 2.50\text{ kg}$) remains glued at $r = 0.300\text{ m}$ from the axle.
- Total moment of inertia about the center axle:
  $$I = I_{\text{bar}} + I_{\text{ball}} = \frac{1}{12}ML^2 + m\left(\frac{L}{2}\right)^2 = \frac{1}{12}(3.50)(0.600)^2 + (2.50)(0.300)^2 = 0.1050 + 0.2250 = 0.3300\text{ kg}\cdot\text{m}^2$$
- Note: The bar's own center of mass is at the axle, so only the remaining ball exerts a gravitational torque and changes potential energy.

### Question 6 — Initial Angular Acceleration Magnitude
- **Question Type:** Instantaneous Rotational Dynamics ($\tau = I\alpha$)
- **Formulas:** $\tau = mg\frac{L}{2} \implies \alpha = \frac{mg(L/2)}{I}$
- **Solution ($g = 9.81\text{ m/s}^2$):**
  $$\tau = (2.50)(9.81)(0.300) = 7.3575\text{ N}\cdot\text{m}$$
  $$\alpha = \frac{7.3575}{0.3300} = \mathbf{22.295\text{ rad/s}^2}$$

### Question 7 — Angular Velocity Swinging Through Vertical
- **Question Type:** Rotational Energy Conservation
- **Formulas:** $\frac{1}{2}I\omega^2 = mg\frac{L}{2} \implies \omega = \sqrt{\frac{2mg(L/2)}{I}} = \sqrt{2\alpha_0}$
- **Solution ($g = 9.81\text{ m/s}^2$):**
  $$\omega = \sqrt{\frac{2(7.3575)}{0.3300}} = \sqrt{44.5909} = \mathbf{6.678\text{ rad/s}}$$
