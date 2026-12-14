# Physics 111: Motions — Complete Course Taxonomy, Formula Reference & Assignment Solutions

This repository organizes the complete **Physics 111 (University of the Fraser Valley)** course on Mechanics / Motions across all **9 assignments (96 questions)** and the **10-experiment Laboratory Manual**.

## Repository Map

- **[Lab Manual Reference (`lab-manual-reference.md`)](lab-manual-reference.md)** — Significant figures, error analysis, error propagation, linear/logarithmic graphing rules, and all 10 experiments mapped to course theory.
- **[Assignment 1: Vectors, Units, Scaling & Density](solutions/assignment-1-vectors-units-density.md)** (12 questions)
- **[Assignment 2: 1D Kinematics & 2D Projectile Motion](solutions/assignment-2-kinematics-projectiles.md)** (9 questions)
- **[Assignment 3-A: Newton's Laws & Dynamics (Conceptual)](solutions/assignment-3a-newtons-laws-conceptual.md)** (13 questions)
- **[Assignment 3-B: Newton's Laws, Equilibrium & Circular Dynamics](solutions/assignment-3b-dynamics-circular-motion.md)** (13 questions)
- **[Assignment 4-A: Work, Kinetic Energy & Springs](solutions/assignment-4a-work-energy-springs.md)** (13 questions)
- **[Assignment 4-B: Potential Energy & Conservation of Mechanical Energy](solutions/assignment-4b-conservation-of-energy.md)** (6 questions)
- **[Assignment 5: Impulse, Momentum & Collisions](solutions/assignment-5-impulse-momentum.md)** (14 questions)
- **[Assignment 6: Rotational Kinematics, Moment of Inertia & Rotational Energy](solutions/assignment-6-rotational-kinematics-energy.md)** (9 questions)
- **[Assignment 7: Torque, Rotational Dynamics & Rolling Motion](solutions/assignment-7-torque-rolling-rotational-dynamics.md)** (7 questions)

---

## Master Question-Type Taxonomy: Concepts, Rules & Formulas

### 1. Vectors, Unit Conversion & Density Scaling
- **Appears in:** Assignment 1 (Q1–Q12) | **Lab Link:** Exp. #1 (Measurement & Uncertainty)
- **Core Concepts:** Component decomposition, vector addition/subtraction, standard angle convention (CCW from $+x$), SI prefix scaling ($\text{cm}, \text{k(m)}^3, \text{Mg}, \text{Pg}$), spherical volume-density scaling, symmetric force equilibrium.
- **Key Rules & Formulas:**
  - Components (angle $\theta$ CCW from $+x$): $A_x = A\cos\theta$, $A_y = A\sin\theta$
  - Resultant magnitude & direction: $R = \sqrt{R_x^2 + R_y^2}$, $\theta = \operatorname{atan2}(R_y, R_x)$ (adjust quadrant so $\theta \in [0^\circ, 360^\circ)$)
  - Vector negation symmetry: $|-\vec{A} - \vec{B}| = |\vec{A} + \vec{B}|$
  - Density & sphere geometry: $\rho = \frac{m}{V}$, $V_{\text{sphere}} = \frac{4}{3}\pi r^3 = \frac{1}{6}\pi d^3 \implies r = \left(\frac{3m}{4\pi\rho}\right)^{1/3}$
  - Symmetric traction forces: $F_{\text{net},x} = 2F\cos\theta \implies F = \frac{F_{\text{net},x}}{2\cos\theta}$

### 2. 1D Kinematics, Free Fall & Graphical Motion Analysis
- **Appears in:** Assignment 2 (Q1–Q6), Assignment 3-B (Q3–Q5, Q7) | **Lab Link:** Exp. #3 (Acceleration Due to Gravity), Exp. #4 (Inclined Plane)
- **Core Concepts:** Average speed over fixed distance, constant-acceleration kinematics, vertical free fall (including non-Earth gravity $g_{\text{Mars}} = 0.379g$), moving reference release (balloon sandbag inherits balloon velocity), velocity-time graph integration (area = displacement) and differentiation (slope = acceleration), polynomial kinematics $v(t) = At + Bt^2$.
- **Key Rules & Formulas:**
  - Average speed: $v_{\text{avg}} = \frac{\Delta x}{\Delta t}$
  - Constant acceleration: $v = v_0 + at$, $\Delta x = v_0 t + \frac{1}{2}at^2$, $v^2 = v_0^2 + 2a\Delta x$, $\Delta x = \frac{v_0 + v}{2}t$
  - Symmetric free fall (return to launch level): $t_{\text{total}} = \frac{2v_0}{g}$, $h_{\max} = \frac{v_0^2}{2g}$
  - Graphical rules: $\Delta x = \int_{t_1}^{t_2} v_x(t)\,dt$ (signed area under $v_x$–$t$), $a_x(t) = \frac{dv_x}{dt}$ (slope of $v_x$–$t$)

### 3. 2D Projectile Motion & Moving-Target Intercept
- **Appears in:** Assignment 2 (Q7–Q9), Assignment 3-A (Q7) | **Lab Link:** Exp. #2 (Projectile Motion), Exp. #7 (Horizontal Launch)
- **Core Concepts:** Independence of horizontal ($a_x = 0$) and vertical ($a_y = -g$) motion, downward launch angles ($v_{0y} < 0$), trajectory equation eliminating time, relative horizontal closure with a moving target.
- **Key Rules & Formulas:**
  - $x(t) = x_0 + (v_0\cos\theta)t$, $y(t) = y_0 + (v_0\sin\theta)t - \frac{1}{2}gt^2$
  - Trajectory equation: $y - y_0 = x\tan\theta - \frac{gx^2}{2v_0^2\cos^2\theta}$
  - Horizontal range (same launch/landing height only): $R = \frac{v_0^2\sin(2\theta)}{g}$
  - Moving target approaching at $v_{\text{ship}}$: $D = (v_{0x} + v_{\text{ship}})t_{\text{flight}}$
  - Net force in air (no drag): $\vec{F}_{\text{net}} = m\vec{g}$ strictly downward at every point on the parabola.

### 4. Newton's Laws, Friction, Tension & Connected Systems
- **Appears in:** Assignment 3-A (Q1–Q8, Q10, Q12–Q13), Assignment 3-B (Q1–Q8, Q11) | **Lab Link:** Exp. #10 (Static Friction)
- **Core Concepts:** Action-reaction pairs (Newton's 3rd Law), apparent weight in accelerating elevators, static vs. kinetic friction decision threshold, multi-body coupled blocks/Atwood machines, 2D static equilibrium of cables, terminal velocity ($F_{\text{drag}} = mg$), time-varying force graphs.
- **Key Rules & Formulas:**
  - Newton's 2nd Law: $\sum \vec{F} = m\vec{a}$ (constant $a \iff$ constant $F_{\text{net}}$)
  - Elevator apparent weight / tension: $N \text{ or } T = m(g + a_y)$ (with $+y$ upward)
  - Friction threshold rule: compute required holding force $f_{\text{req}}$ and maximum static friction $f_{s,\max} = \mu_s N$. If $|f_{\text{req}}| \le f_{s,\max}$, block stays at rest with static friction; if $|f_{\text{req}}| > f_{s,\max}$, block slides and kinetic friction $f_k = \mu_k N$ opposes the direction of motion.
  - Coupled horizontal blocks (mass $m_1$ pushed by $F$ into $m_2$, frictionless): $a = \frac{F}{m_1 + m_2}$, internal contact/tension force $= \frac{m_{\text{trailing}}}{m_1 + m_2}F$
  - Atwood machine: $a = \frac{|m_1 - m_2|}{m_1 + m_2}g$
  - Symmetric V-string suspension (angle $\theta$ from vertical): $2T\cos\theta = W \implies T = \frac{W}{2\cos\theta}$

### 5. Uniform Circular Motion & Vertical Loops
- **Appears in:** Assignment 3-A (Q9, Q11), Assignment 3-B (Q9–Q10, Q12–Q13), Assignment 4-B (Q2), Assignment 6 (Q4) | **Lab Link:** Exp. #8 (Hooke's Law & Circular Motion)
- **Core Concepts:** Centripetal acceleration toward center, normal force at top/bottom of vertical loops, weightlessness condition ($N = 0$), conical/double-string rotating pendulum.
- **Key Rules & Formulas:**
  - Centripetal acceleration & force: $a_c = \frac{v^2}{R} = \omega^2 R = \frac{4\pi^2 R}{T^2}$, $F_c = ma_c$
  - Inside a vertical loop (bottom): $N_{\text{bottom}} - mg = \frac{mv^2}{R} \implies N_{\text{bottom}} = m\left(\frac{v^2}{R} + g\right)$
  - Inside a vertical loop (top): $N_{\text{top}} + mg = \frac{mv^2}{R} \implies N_{\text{top}} = m\left(\frac{v^2}{R} - g\right)$
  - Over the top of a hill: $mg - N = \frac{mv^2}{R}$; weightless ($N = 0$) when $v = \sqrt{gR}$

### 6. Work, Work-Energy Theorem, Springs & Potential Energy
- **Appears in:** Assignment 4-A (Q1–Q13), Assignment 4-B (Q1–Q6), Assignment 5 (Q13–Q14) | **Lab Link:** Exp. #6 (Conservation of Energy), Exp. #8 (Hooke's Law)
- **Core Concepts:** Work from $F_x(x)$ area (sign flips when moving in $-x$ direction), work by constant forces on inclines, elastic spring potential energy, conservative force from potential energy $F_x = -dU/dx$, conservation of mechanical energy with non-conservative work ($W_{\text{nc}}$).
- **Key Rules & Formulas:**
  - Work: $W = \vec{F}\cdot\vec{d} = Fd\cos\phi$; variable 1D force: $W = \int_{x_1}^{x_2} F_x(x)\,dx$ (note $\int_b^a = -\int_a^b$)
  - Normal force perpendicular to displacement: $W_N = 0$
  - Work-Energy Theorem: $W_{\text{total}} = \Delta K = \frac{1}{2}mv_f^2 - \frac{1}{2}mv_i^2$
  - Spring energy: $U_s = \frac{1}{2}kx^2$, gravitational energy: $U_g = mgy$
  - Generalized energy conservation: $K_i + U_i + W_{\text{other}} = K_f + U_f$
  - Force from potential energy: $F_x = -\frac{dU}{dx}$

### 7. Impulse, Linear Momentum & Collisions
- **Appears in:** Assignment 5 (Q1–Q14) | **Lab Link:** Exp. #7 (Conservation of Momentum)
- **Core Concepts:** 2D vector impulse-momentum theorem, average impact force, impulse as area under $F_x(t)$, completely inelastic collisions (ballistic pendulum: momentum conserved during impact, mechanical energy conserved during upward swing).
- **Key Rules & Formulas:**
  - Impulse: $\vec{J} = \int \vec{F}\,dt = \vec{F}_{\text{avg}}\Delta t = \Delta\vec{p} = m(\vec{v}_f - \vec{v}_i)$
  - Ballistic pendulum: $m_b v_b = (m_b + m_p)V \implies K_{\text{after}} = \frac{1}{2}(m_b + m_p)V^2 = (m_b + m_p)gh$

### 8. Rotational Kinematics, Inertia, Torque, Power & Rolling
- **Appears in:** Assignment 6 (Q1–Q9), Assignment 7 (Q1–Q7) | **Lab Link:** Exp. #9 (Moments of Inertia)
- **Core Concepts:** Constant angular acceleration, rpm-to-rad/s conversion, moments of inertia for standard rigid bodies, rotational kinetic energy, conservation of energy for pivoting bars/sticks, 2D torque summation, rotational Newton's 2nd Law, rolling without slipping on an incline, rotational power.
- **Key Rules & Formulas:**
  - Conversion: $1\text{ rev} = 2\pi\text{ rad}$, $\omega\text{ (rad/s)} = \text{rpm} \times \frac{2\pi}{60}$
  - Rotational kinematics: $\omega = \omega_0 + \alpha t$, $\Delta\theta = \omega_0 t + \frac{1}{2}\alpha t^2 = \frac{\omega_0 + \omega}{2}t$, $\omega^2 = \omega_0^2 + 2\alpha\Delta\theta$
  - Linear-angular links: $v = \omega r$, $a_t = \alpha r$, $a_r = \omega^2 r$
  - Moments of inertia: Slender rod about center $I = \frac{1}{12}mL^2$; rod about end $I = \frac{1}{3}mL^2$; solid sphere $I = \frac{2}{5}mR^2$; solid disk $I = \frac{1}{2}mR^2$; point mass $I = mr^2$
  - Torque & rotational dynamics: $\tau = rF\sin\phi = r_\perp F$ (CCW positive), $\sum\tau = I\alpha$
  - Rotational energy & power: $K_{\text{rot}} = \frac{1}{2}I\omega^2$, $P = \tau\omega$
  - Rolling without slipping (no-slip constraint $a_{\text{cm}} = \alpha R$) on incline $\theta$:
    $$a_{\text{cm}} = -\frac{g\sin\theta}{1 + I_{\text{cm}}/(mR^2)}, \quad \mu_{s,\min} = \frac{\tan\theta}{1 + mR^2/I_{\text{cm}}}$$

---

## Global Course Notes & Standard Constants
- **Gravitational Acceleration ($g$):** The UFV Physics 111 Lab Manual establishes $g = 9.81 \pm 0.01\text{ m/s}^2$. Most assignments (A3-B, A4-A, A4-B, A5, A7) match $g = 9.81\text{ m/s}^2$, while a few problems (notably A2 Q2–Q5 and A3-B Q12–Q13) use $g = 9.80\text{ m/s}^2$. Each solution explicitly states the value of $g$ used.
- **Rounding Practice:** Keep full precision during intermediate steps and round only at the final step to avoid round-off accumulation (matching Lab Manual Section E.3).
