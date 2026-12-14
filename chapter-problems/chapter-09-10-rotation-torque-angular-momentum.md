# Chapters 9 & 10: Rotational Kinematics, Moment of Inertia, Torque, Rolling & Angular Momentum

**Sources:** `Chapter_9 - Copy.pdf` (11 pages, 10 problems) and `Chapter_10 - Copy (1).pdf` (17 pages, 12 problems) — **22 unique problems**.

## Core Equations & Solving Framework
- **Rotational kinematics (constant $\alpha$):** $\omega = \omega_0 + \alpha t$, $\Delta\theta = \omega_0 t + \frac{1}{2}\alpha t^2$, $\omega^2 = \omega_0^2 + 2\alpha\Delta\theta$
- **Linear–angular links:** $s = R\theta$, $v = R\omega$, $a_t = R\alpha$, $a_c = R\omega^2$
- **Moment of inertia & Parallel-Axis Theorem:** $I = \sum m_i r_i^2$, $I = I_{\text{cm}} + Md^2$
  - Thin rod (center): $\frac{1}{12}ML^2$; (end): $\frac{1}{3}ML^2$
  - Solid disk/cylinder: $\frac{1}{2}MR^2$; hollow cylinder/hoop: $MR^2$; solid sphere: $\frac{2}{5}MR^2$
- **Rotational dynamics & energy:** $\vec{\tau} = \vec{r}\times\vec{F}$, $\tau_{\text{net}} = I\alpha$, $K_{\text{rot}} = \frac{1}{2}I\omega^2$, $W = \tau\Delta\theta$
- **Rolling without slipping:** $K_{\text{tot}} = \frac{1}{2}Mv_{\text{cm}}^2 + \frac{1}{2}I_{\text{cm}}\omega^2 = \frac{1}{2}Mv^2(1 + c)$ where $I_{\text{cm}} = cMR^2$
- **Angular momentum conservation ($\tau_{\text{ext}} = 0$):** $L = I\omega = \text{const}$

---

## Chapter 9: Rotational Kinematics & Energy

### Q9.1 — Ultracentrifuge Spin-Up (`Ch 9 p.2`)
**Given:** $R = 8.00\text{ cm} = 0.0800\text{ m}$, accelerates uniformly from rest to $v_f = 150\text{ m/s}$ in $t = 100\text{ s}$.  
**Find:** (a) Angular acceleration $\alpha$; (b) number of revolutions.  
**Steps:**
1. **(a)** $\omega_f = \frac{v_f}{R} = \frac{150}{0.0800} = 1875\text{ rad/s} \implies \alpha = \frac{\omega_f}{t} = \mathbf{18.8\text{ rad/s}^2}$.
2. **(b)** $\Delta\theta = \frac{1}{2}\omega_f t = 93{,}750\text{ rad} \implies N = \frac{93{,}750}{2\pi} = \mathbf{1.49 \times 10^4\text{ rev}}$.

---

### Q9.2 — Rolling Ball Second Revolution Time (`Ch 9 p.3`)
**Given:** Starts from rest with constant $\alpha$; completes 1st revolution in $t_1 = 3.60\text{ s}$.  
**Find:** Time required for the 2nd revolution alone.  
**Steps:**
1. Since $\theta = \frac{1}{2}\alpha t^2 \propto t^2$, time for 2 revolutions is $t_2 = \sqrt{2}\,t_1 = 3.60\sqrt{2} = 5.091\text{ s}$.
2. Duration of the 2nd revolution: $\Delta t = t_2 - t_1 = 5.091 - 3.60 = \mathbf{1.49\text{ s}}$.

---

### Q9.3 — Equilateral Triangle Wire Moment of Inertia (`Ch 9 p.4`)
**Given:** Uniform wire of total mass $m$ and length $3b$ bent into an equilateral triangle (side $b$, mass $m/3$ per side). Axis perpendicular to the triangle through one vertex.  
**Find:** Moment of inertia $I$.  
**Steps:**
1. Two sides touching the vertex (rod pivoted at end): $I_1 = I_2 = \frac{1}{3}\left(\frac{m}{3}\right)b^2 = \frac{1}{9}mb^2$.
2. Opposite side (center is at distance $d = \frac{\sqrt{3}}{2}b$ from vertex); apply Parallel-Axis Theorem:
   $$I_3 = \frac{1}{12}\left(\frac{m}{3}\right)b^2 + \left(\frac{m}{3}\right)\left(\frac{3}{4}b^2\right) = \frac{1}{36}mb^2 + \frac{9}{36}mb^2 = \frac{5}{18}mb^2.$$
3. Total: $I = \frac{2}{9}mb^2 + \frac{5}{18}mb^2 = \mathbf{\frac{1}{2}mb^2}$ (**E**).

---

### Q9.4 — Barbell Moment of Inertia (`Ch 9 p.5`)
**Given:** Two solid spheres ($M_s = 50\text{ kg}$, $R = 0.17\text{ m}$) attached to the ends of a uniform rod ($M_r = 12\text{ kg}$, $L = 0.96\text{ m}$). Axis through center of rod perpendicular to rod.  
**Find:** Total $I$.  
**Steps:**
1. Distance from axis to each sphere's center: $d = \frac{L}{2} + R = 0.48 + 0.17 = 0.65\text{ m}$.
2. $I_{\text{rod}} = \frac{1}{12}(12)(0.96)^2 = 0.922\text{ kg}\cdot\text{m}^2$.
3. $I_{\text{2 spheres}} = 2\left[\frac{2}{5}(50)(0.17)^2 + 50(0.65)^2\right] = 2(0.578 + 21.125) = 43.41\text{ kg}\cdot\text{m}^2$.
4. Total: $I = 0.92 + 43.41 = \mathbf{44\text{ kg}\cdot\text{m}^2}$.

---

### Q9.5 — Flywheel-Powered Car (`Ch 9 p.6`)
**Given:** Solid disk flywheel ($M_f = 370\text{ kg}$, $R = 0.500\text{ m}$) spinning at $f = 230\text{ rev/s}$ transfers all rotational KE to a $1600\text{ kg}$ car.  
**Find:** Car speed $v$.  
**Steps:**
1. $I = \frac{1}{2}(370)(0.500)^2 = 46.25\text{ kg}\cdot\text{m}^2$; $\omega = 2\pi(230) = 1445.1\text{ rad/s}$.
2. $\frac{1}{2}m_{\text{car}}v^2 = \frac{1}{2}I\omega^2 \implies v = \omega\sqrt{\frac{I}{m_{\text{car}}}} = 1445.1\sqrt{\frac{46.25}{1600}} = \mathbf{246\text{ m/s}}$.

---

### Q9.6 — Grinding Wheel Deceleration (`Ch 9 p.7`)
**Given:** Reaches $\omega = 25\text{ rad/s}$ in $10\text{ s}$, runs at $25\text{ rad/s}$ for $37\text{ s}$, then decelerates at $\alpha = -1.5\text{ rad/s}^2$ to rest.  
**Find:** Stopping time.  
**Steps:**
1. $t_{\text{stop}} = \frac{0 - 25}{-1.5} = 16.7 \approx \mathbf{17\text{ s}}$ (**A**).

---

### Q9.7 — Time for One Revolution (`Ch 9 p.8`)
**Given:** Starts from rest with $\alpha = 0.010\text{ rad/s}^2$.  
**Find:** Time for 1 revolution ($\Delta\theta = 2\pi\text{ rad}$).  
**Steps:**
1. $2\pi = \frac{1}{2}(0.010)t^2 \implies t = \sqrt{\frac{4\pi}{0.010}} = 35.4 \approx \mathbf{35\text{ s}}$ (**D**).

---

### Q9.8 — Meter Stick Shifted Pivot Ratio (`Ch 9 p.9`)
**Given:** $1.00\text{ m}$ uniform stick; $I_1$ about $50\text{ cm}$ mark (COM), $I_2$ about $30\text{ cm}$ mark ($d = 0.20\text{ m}$).  
**Find:** Ratio $I_2 / I_1$.  
**Steps:**
1. $I_1 = \frac{1}{12}ML^2$; $I_2 = \frac{1}{12}ML^2 + Md^2$.
2. $\frac{I_2}{I_1} = 1 + 12\left(\frac{d}{L}\right)^2 = 1 + 12(0.20)^2 = 1.48 \approx \mathbf{1.5}$ (**A**).

---

### Q9.9 — Two-Mass Light Rod Rotating (`Ch 9 p.10`)
**Given:** $1.00\text{ m}$ massless rod with $2.0\text{ kg}$ and $3.0\text{ kg}$ at ends, pivoted $0.30\text{ m}$ from the $3.0\text{ kg}$ mass ($0.70\text{ m}$ from the $2.0\text{ kg}$ mass); $K = 100\text{ J}$.  
**Find:** (a) $I$; (b) rotational speed in $\text{rev/s}$.  
**Steps:**
1. **(a)** $I = 2.0(0.70)^2 + 3.0(0.30)^2 = 0.98 + 0.27 = \mathbf{1.25\text{ kg}\cdot\text{m}^2}$.
2. **(b)** $\omega = \sqrt{\frac{2K}{I}} = \sqrt{\frac{200}{1.25}} = 12.65\text{ rad/s} \implies f = \frac{12.65}{2\pi} = \mathbf{2.01\text{ rev/s}}$.

---

### Q9.10 — Flywheel Disk Mass from Work Done (`Ch 9 p.11`)
**Given:** Solid disk ($R = 1.2\text{ m}$) slows from $500\text{ rpm}$ to rest while doing $W = 5.1\text{ kJ}$ of work.  
**Find:** Mass $M$.  
**Steps:**
1. $\omega = 500\left(\frac{2\pi}{60}\right) = 52.36\text{ rad/s}$.
2. $W = \frac{1}{2}\left(\frac{1}{2}MR^2\right)\omega^2 \implies M = \frac{4W}{R^2\omega^2} = \frac{4(5100)}{(1.2)^2(52.36)^2} = \mathbf{5.2\text{ kg}}$ (**A**).

---

## Chapter 10: Torque, Rolling & Angular Momentum

### Q10.1 — Net Torque on a Triangular Plate (`Ch 10 p.2`)
**Given:** Plate $OAB$ pivoted at $O$ ($OA = 0.60\text{ m}$ vertical, $OB = 0.80\text{ m}$ horizontal): $F_1 = 6\text{ N}$ at $A$ ($30^\circ$ above horizontal, CW), $F_2 = 9\text{ N}$ perpendicular to $OB$ (CCW), $F_3 = 7\text{ N}$ at $O$.  
**Find:** Net torque about $O$ (CCW positive).  
**Steps:**
1. $\tau_1 = -F_1(OA)\cos 30^\circ = -(6)(0.60)(0.866) = -3.12\text{ N}\cdot\text{m}$.
2. $\tau_2 = +F_2(OB) = +(9)(0.80) = +7.20\text{ N}\cdot\text{m}$.
3. $\tau_3 = 0$ (line of action passes through pivot $O$).
4. $\tau_{\text{net}} = 7.20 - 3.12 = +4.08 \approx \mathbf{4.1\text{ N}\cdot\text{m}}$ (**A**).

---

### Q10.2 — Friction Torque Stopping an Apparatus (`Ch 10 p.3`)
**Given:** $I = 0.0850\text{ kg}\cdot\text{m}^2$, $\omega_0 = 30\text{ rpm} = \pi\text{ rad/s}$, stops in $240\text{ rev}$ ($\Delta\theta = 480\pi\text{ rad}$).  
**Find:** Friction torque $\tau$.  
**Steps:**
1. Work–energy: $\tau\Delta\theta = \frac{1}{2}I\omega_0^2 \implies \tau = \frac{I\omega_0^2}{2\Delta\theta} = \frac{(0.0850)\pi^2}{2(480\pi)} = \mathbf{2.78 \times 10^{-4}\text{ N}\cdot\text{m}}$ (**D**).

---

### Q10.3 — Falling Hinged Uniform Rod (`Ch 10 p.4`)
**Given:** Uniform rod ($L = 2.40\text{ m}$, $W = 135\text{ N}$) hinged at bottom, released from vertical; reaches $\theta = 55.0^\circ$ from vertical.  
**Find:** Tangential acceleration of the upper tip.  
**Steps:**
1. Torque about hinge: $\tau = mg\frac{L}{2}\sin\theta = I\alpha = \left(\frac{1}{3}mL^2\right)\alpha \implies \alpha = \frac{3g\sin\theta}{2L}$.
2. Tip tangential acceleration: $a_t = L\alpha = \frac{3}{2}g\sin 55.0^\circ = 1.5(9.81)(0.8192) = \mathbf{12.0\text{ m/s}^2}$ (**D**).

---

### Q10.4 — Torque Stopping a Spinning Solid Sphere (`Ch 10 p.5`)
**Given:** Solid sphere ($M = 1.85\text{ kg}$, $D = 45.0\text{ cm} \implies R = 0.225\text{ m}$) spinning at $f = 2.40\text{ rev/s}$ stops in $18.2\text{ rev}$.  
**Find:** Constant retarding torque.  
**Steps:**
1. $I = \frac{2}{5}MR^2 = 0.4(1.85)(0.225)^2 = 0.03746\text{ kg}\cdot\text{m}^2$.
2. $\omega_0 = 2\pi(2.40) = 15.08\text{ rad/s}$; $\Delta\theta = 2\pi(18.2) = 114.35\text{ rad}$.
3. $\tau = \frac{\frac{1}{2}I\omega_0^2}{\Delta\theta} = \frac{0.5(0.03746)(15.08)^2}{114.35} = \mathbf{0.0372\text{ N}\cdot\text{m}}$ (**B**).

---

### Q10.5 — Solid Sphere Rolling Down a Ramp (`Ch 10 p.6–8`)
**Given:** Solid sphere ($M = 1.5\text{ kg}$, $D = 30.0\text{ cm} \implies R = 0.150\text{ m}$) rolls without slipping from rest $s = 7.0\text{ m}$ down a $35^\circ$ incline ($h = 7.0\sin 35^\circ = 4.015\text{ m}$).  
**Find:** (a) $v_f$; (b) $\omega_f$; (c) angular displacement $\Delta\theta$; (d) dependence on $M$ and $R$.  
**Steps:**
1. **(a)** $Mgh = \frac{1}{2}Mv^2 + \frac{1}{2}\left(\frac{2}{5}MR^2\right)\frac{v^2}{R^2} = \frac{7}{10}Mv^2 \implies v_f = \sqrt{\frac{10}{7}gh} = \sqrt{\frac{10}{7}(9.81)(4.015)} = \mathbf{7.5\text{ m/s}}$.
2. **(b)** $\omega_f = \frac{v_f}{R} = \frac{7.5}{0.150} = \mathbf{50\text{ rad/s}}$.
3. **(c)** $\Delta\theta = \frac{s}{R} = \frac{7.0}{0.150} = 46.7 \approx \mathbf{47\text{ rad}}$.
4. **(d)** $v_f$ is **independent of both $M$ and $R$**; $\omega_f = v_f/R$ depends on $R$ (inversely) but not $M$.

---

### Q10.6 — Clay Dropped onto a Potter's Wheel (`Ch 10 p.9–10`)
**Given:** Wheel ($I = 46\text{ kg}\cdot\text{m}^2$) slows from $40\text{ rpm}$ to $32\text{ rpm}$ when clay lands at $d = 1.2\text{ m}$ from the axis.  
**Find:** Mass of clay $m$.  
**Steps:**
1. $I\omega_i = (I + md^2)\omega_f \implies 46(40) = (46 + 1.44m)(32)$.
2. $46 + 1.44m = 57.5 \implies m = \frac{11.5}{1.44} = \mathbf{8.0\text{ kg}}$ (**A**).

---

### Q10.7 — Hollow Cylinder Dropped onto a Spinning Disk (`Ch 10 p.11–12`)
**Given:** Solid disk ($M = 3.7\text{ kg}$, $R = 0.40\text{ m}$) spins at $30\text{ rpm}$ ($\pi\text{ rad/s}$); an identical-mass/radius hollow cylinder drops concentrically onto it.  
**Find:** Final angular momentum $L_f$ (and bonus $\omega_f$).  
**Steps:**
1. No external torque $\implies L_f = L_i = \frac{1}{2}MR^2\omega_i = \frac{1}{2}(3.7)(0.40)^2(\pi) = \mathbf{0.93\text{ kg}\cdot\text{m}^2/\text{s}}$ (**A**).
2. *(Bonus)* $I_f = \frac{1}{2}MR^2 + MR^2 = 3I_i \implies \omega_f = \frac{30}{3} = 10\text{ rpm}$.

---

### Q10.8 — 3D Torque Cross Product (`Ch 10 p.13`)
**Given:** $\vec{r} = 3\hat{i} + 4\hat{j} - 2\hat{k}\text{ m}$, $\vec{F} = 5\hat{i} - 2\hat{j} + 3\hat{k}\text{ N}$.  
**Find:** $\vec{\tau} = \vec{r}\times\vec{F}$.  
**Steps:**
1. $\tau_x = (4)(3) - (-2)(-2) = 12 - 4 = +8$.
2. $\tau_y = (-2)(5) - (3)(3) = -10 - 9 = -19$.
3. $\tau_z = (3)(-2) - (4)(5) = -6 - 20 = -26$.
4. $\vec{\tau} = \mathbf{8\hat{i} - 19\hat{j} - 26\hat{k}\text{ N}\cdot\text{m}}$ (**B**).

---

### Q10.9 — Solid Sphere Rolling Up a Ramp (`Ch 10 p.14`)
**Given:** Solid sphere rolling at $v_i = 5.50\text{ m/s}$ rolls $s = 3.00\text{ m}$ up a $25.0^\circ$ incline ($h = 3.00\sin 25.0^\circ = 1.268\text{ m}$).  
**Find:** Speed $v_f$ at that point.  
**Steps:**
1. $\frac{7}{10}Mv_i^2 = \frac{7}{10}Mv_f^2 + Mgh \implies v_f = \sqrt{v_i^2 - \frac{10}{7}gh}$.
2. $v_f = \sqrt{5.50^2 - \frac{10}{7}(9.81)(1.268)} = \sqrt{30.25 - 17.77} = \mathbf{3.53\text{ m/s}}$ (**E**).

---

### Q10.10 — Solid Disk Rolling Down a Ramp (`Ch 10 p.15`)
**Given:** Solid **disk** ($R = 1.60\text{ m}$, $m = 2.30\text{ kg}$) starts from rest and reaches $\omega_f = 5.35\text{ rad/s}$ at the bottom.  
**Find:** Height $h$ of the ramp.  
**Steps:**
1. For a solid disk ($I = \frac{1}{2}mR^2$), total KE is $\frac{1}{2}m(\omega R)^2 + \frac{1}{2}\left(\frac{1}{2}mR^2\right)\omega^2 = \frac{3}{4}m\omega^2 R^2$.
2. $mgh = \frac{3}{4}m\omega_f^2 R^2 \implies h = \frac{3(5.35)^2(1.60)^2}{4(9.81)} = \mathbf{5.61\text{ m}}$ (**A**).
> **Erratum Note:** The handwritten note on `Ch 10 p.15` wrote $I = \frac{2}{5}mR^2$ (solid sphere) by mistake instead of $\frac{1}{2}mR^2$ (solid disk); using the correct disk inertia gives $5.61\text{ m}$, matching Answer A.

---

### Q10.11 — Bicycle Wheel Angular Momentum Direction (`Ch 10 p.16`)
**Given:** Rim mass $m = 2.0\text{ kg}$, $R = 0.20\text{ m}$, bike rolls North at $v = 5.0\text{ m/s}$.  
**Find:** Magnitude and direction of $\vec{L}$.  
**Steps:**
1. Magnitude: $L = I\omega = (mR^2)\left(\frac{v}{R}\right) = mRv = (2.0)(0.20)(5.0) = \mathbf{2.0\text{ kg}\cdot\text{m}^2/\text{s}}$.
2. Direction (right-hand rule): top of the wheel moves North, front moves down, bottom moves South, back moves up — curling right-hand fingers along this rotation points your thumb **west** (**A**).
> **Erratum Note:** The handwritten note on `Ch 10 p.16` wrote "east"; applying the right-hand rule correctly yields **west**.

---

### Q10.12 — People Stepping onto a Merry-Go-Round (`Ch 10 p.17`)
**Given:** Merry-go-round ($R = 5.0\text{ m}$, $I = 2000\text{ kg}\cdot\text{m}^2$) spins at $\omega_i = 1.0\text{ rad/s}$; two $60\text{ kg}$ people step onto the outer rim.  
**Find:** Final angular speed $\omega_f$.  
**Steps:**
1. $I_f = 2000 + 2(60)(5.0)^2 = 2000 + 3000 = 5000\text{ kg}\cdot\text{m}^2$.
2. $\omega_f = \frac{I_i\omega_i}{I_f} = \frac{2000(1.0)}{5000} = \mathbf{0.40\text{ rad/s}}$ (**B**).
