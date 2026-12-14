# Assignment 2 — 1D Kinematics, Free Fall & 2D Projectile Motion

**Scope:** 7 Problems, 9 Questions.

---

## Problem 1 (Question 1): Average Speed & Travel Time Difference

### Question 1 — Hope to Vancouver Highway Trip
- **Question Type:** 1D Constant/Average Speed Kinematics
- **Constraints:** Normal speed $v_1 = 105\text{ km/h}$, normal time $t_1 = 1\text{ h } 50\text{ min} = 110\text{ min}$, traffic speed $v_2 = 67\text{ km/h}$, same distance $d$. Express extra time in **minutes**.
- **Formulas:** $d = v_1 t_1 = v_2 t_2 \implies \Delta t = t_2 - t_1 = t_1\left(\frac{v_1}{v_2} - 1\right)$
- **Solution:**
  $$t_2 = 110\text{ min} \times \frac{105\text{ km/h}}{67\text{ km/h}} = 172.388\text{ min}$$
  $$\Delta t = 172.388 - 110 = \mathbf{62.39\text{ min}} \quad (\text{Key: } 62.38\text{ min})$$

---

## Problem 2 (Questions 2–3): Vertical Free Fall on Mars

### Shared Constraints
- $g_{\text{Mars}} = 0.379\,g$ (using $g = 9.80\text{ m/s}^2 \implies g_{\text{Mars}} = 3.7142\text{ m/s}^2$).
- Air resistance negligible; ball returns to launch level at $t_{\text{total}} = 7.30\text{ s}$.

### Question 2 — Initial Launch Speed
- **Question Type:** Symmetric Vertical Free Fall
- **Formulas:** $y = v_0 t - \frac{1}{2}g_{\text{Mars}}t^2 = 0 \implies v_0 = \frac{1}{2}g_{\text{Mars}}t_{\text{total}}$
- **Solution:**
  $$v_0 = \frac{1}{2}(3.7142\text{ m/s}^2)(7.30\text{ s}) = \mathbf{13.557\text{ m/s}} \quad (\text{Key: } 13.556\text{ m/s})$$

### Question 3 — Maximum Height Above Original Point
- **Question Type:** Free Fall Peak Height ($v_y = 0$ at apex)
- **Formulas:** $v^2 = v_0^2 - 2g_{\text{Mars}}h_{\max} \implies h_{\max} = \frac{v_0^2}{2g_{\text{Mars}}}$
- **Solution:**
  $$h_{\max} = \frac{(13.5568\text{ m/s})^2}{2(3.7142\text{ m/s}^2)} = \mathbf{24.7412\text{ m}}$$

---

## Problem 3 (Questions 4–5): Sandbag Released from Rising Hot-Air Balloon

### Shared Constraints
- Coordinate origin $y = 0$ at the ground; upward is $+y$.
- Initial position $y_0 = 40.0\text{ m}$; sandbag inherits balloon's upward velocity $v_{0y} = +5.00\text{ m/s}$.
- Free fall: $a_y = -g = -9.80\text{ m/s}^2$; evaluate at $t = 0.365\text{ s}$.

### Question 4 — Position at $t = 0.365\text{ s}$
- **Question Type:** 1D Free Fall with Non-Zero Initial Velocity & Height
- **Formulas:** $y(t) = y_0 + v_{0y}t - \frac{1}{2}gt^2$
- **Solution:**
  $$y(0.365) = 40.0 + (5.00)(0.365) - \frac{1}{2}(9.80)(0.365)^2 = 40.0 + 1.825 - 0.6528 = 41.17\text{ m} \approx \mathbf{41.2\text{ m}}$$

### Question 5 — Magnitude of Velocity at $t = 0.365\text{ s}$
- **Question Type:** 1D Free Fall Instantaneous Speed
- **Formulas:** $v_y(t) = v_{0y} - gt$
- **Solution:**
  $$v_y(0.365) = 5.00 - (9.80)(0.365) = 5.00 - 3.577 = \mathbf{1.423\text{ m/s}}$$

---

## Problem 4 (Question 6): Displacement from a Velocity–Time Graph

### Question 6 — Gazelle Total Displacement ($0$ to $12.0\text{ s}$)
- **Question Type:** Graphical Kinematics (Area under $v_x$–$t$ curve)
- **Constraints:** Initial position $x_0 = 15\text{ m}$ (distractor—question asks for **displacement moved** $\Delta x$, not final position $x_f$). Graph segments: $(0, 4.00) \to (10.0, 12.0)$ (trapezoid), $(10.0, 12.0) \to (12.0, 0)$ (triangle).
- **Formulas:** $\Delta x = \int_0^{12} v_x(t)\,dt = A_{\text{trapezoid}} + A_{\text{triangle}}$
- **Solution:**
  $$A_1 = \frac{1}{2}(4.00 + 12.0)(10.0) = 80.0\text{ m}$$
  $$A_2 = \frac{1}{2}(12.0)(12.0 - 10.0) = 12.0\text{ m}$$
  $$\Delta x = 80.0 + 12.0 = \mathbf{92\text{ m}}$$

---

## Problem 5 (Question 7): 2D Projectile Motion onto a Moving Ship

### Question 7 — Required Distance $D$ from Dock
- **Question Type:** Elevated Projectile + Moving Target Intercept
- **Constraints:** $v_0 = 15.0\text{ m/s}$ at $\theta = 60.0^\circ$ above horizontal; launch height $y_0 = 8.75\text{ m}$ above deck ($y_f = 0$); ship approaches dock at $v_{\text{ship}} = 45.0\text{ cm/s} = 0.450\text{ m/s}$; air resistance negligible.
- **Formulas:**
  - $v_{0x} = v_0\cos\theta$, $v_{0y} = v_0\sin\theta$
  - $y_f - y_0 = v_{0y}t - \frac{1}{2}gt^2 \implies \frac{1}{2}gt^2 - v_{0y}t - 8.75 = 0$
  - $D = x_{\text{equipment}} + x_{\text{ship}} = (v_{0x} + v_{\text{ship}})t$
- **Solution (using $g = 9.80\text{ m/s}^2$):**
  $$v_{0x} = 15.0\cos(60.0^\circ) = 7.500\text{ m/s}, \qquad v_{0y} = 15.0\sin(60.0^\circ) = 12.9904\text{ m/s}$$
  $$t = \frac{12.9904 + \sqrt{(12.9904)^2 + 2(9.80)(8.75)}}{9.80} = \frac{12.9904 + 18.4459}{9.80} = 3.2078\text{ s}$$
  $$D = (7.500 + 0.450)(3.2078) = \mathbf{25.50\text{ m}} \quad (\text{Key: } 25.494\text{ m}; \text{ with } g = 9.81,\ D = 25.480\text{ m})$$

---

## Problem 6 (Question 8): Downward-Angled Projectile off a Roof

### Question 8 — Horizontal Impact Distance of Snowball
- **Question Type:** Projectile Launched Below Horizontal
- **Constraints:** Origin at roof edge $(0, 0)$, $+x$ right, $+y$ up; ground at $y = -14.0\text{ m}$; $v_0 = 7.00\text{ m/s}$ at $\theta = -40.0^\circ$; ignore air resistance. (The $4.0\text{ m}$ person in the figure is a distractor.)
- **Formulas:** $y = v_{0y}t - \frac{1}{2}gt^2$, $x = v_{0x}t$
- **Solution (using $g = 9.80\text{ m/s}^2$):**
  $$v_{0x} = 7.00\cos(40.0^\circ) = 5.3623\text{ m/s}, \qquad v_{0y} = -7.00\sin(40.0^\circ) = -4.4995\text{ m/s}$$
  $$-14.0 = -4.4995t - 4.90t^2 \implies 4.90t^2 + 4.4995t - 14.0 = 0$$
  $$t = \frac{-4.4995 + \sqrt{(4.4995)^2 + 4(4.90)(14.0)}}{9.80} = \frac{-4.4995 + 17.1652}{9.80} = 1.2924\text{ s}$$
  $$x = (5.3623)(1.2924) = \mathbf{6.930\text{ m}} \quad (\text{Key: } 6.929\text{ m}; \text{ with } g = 9.81,\ x = 6.928\text{ m})$$

---

## Problem 7 (Question 9): Daredevil Motorcycle River Jump

### Question 9 — Minimum Takeoff Speed to Clear River
- **Question Type:** Trajectory Equation Inversion (Solving for $v_0$)
- **Constraints:** Ramp angle $\theta = 53.0^\circ$; horizontal span $x = 40.0\text{ m}$; landing elevation $y = -15.0\text{ m}$ (far bank $15.0\text{ m}$ lower than ramp top); river depth $100\text{ m}$ is a distractor; ignore air resistance.
- **Formulas:** $y = x\tan\theta - \frac{gx^2}{2v_0^2\cos^2\theta} \implies v_0 = \sqrt{\frac{gx^2}{2\cos^2\theta\,(x\tan\theta - y)}}$
- **Solution (using $g = 9.80\text{ m/s}^2$):**
  $$x\tan\theta - y = 40.0\tan(53.0^\circ) - (-15.0) = 53.0818 + 15.0 = 68.0818\text{ m}$$
  $$v_0 = \sqrt{\frac{(9.80)(40.0)^2}{2\cos^2(53.0^\circ)(68.0818)}} = \sqrt{\frac{15680}{49.313}} = \mathbf{17.831\text{ m/s}} \quad (\text{Key: } 17.833\text{ m/s}; \text{ with } g = 9.81,\ v_0 = 17.840\text{ m/s})$$
