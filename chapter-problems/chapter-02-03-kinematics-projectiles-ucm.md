# Chapters 2 & 3: 1D/2D Kinematics, Projectiles & Uniform Circular Motion

Extracted and deduplicated from `Chapter-2-3.pdf` and worked solutions `Chapter_2-3.pdf` (18 unique problems).

---

## 1. Basic Kinematics, Graphs & Calculus

### Q2.1 — Average Velocity vs. Average Speed (`Ch 2-3, p. 41` / `Worked p. 2–4`)
**Problem:** A woman walks south at $2.00\text{ m/s}$ for $60.0\text{ min}$, then north $3000\text{ m}$ in $25.0\text{ min}$. Find (a) average velocity and (b) average speed.
**Steps:**
1. Set $+y =$ North. Convert times: $t_1 = 3600\text{ s}$, $t_2 = 1500\text{ s}$, $t_{\text{tot}} = 5100\text{ s}$.
2. Displacements: $\Delta y_1 = -(2.00)(3600) = -7200\text{ m}$; $\Delta y_2 = +3000\text{ m}$. Net $\Delta y = -4200\text{ m}$.
3. (a) $v_{\text{avg}} = \frac{\Delta y}{t_{\text{tot}}} = \frac{-4200}{5100} = -0.824\text{ m/s}$ ($0.824\text{ m/s}$ south).
4. (b) Total distance $= 7200 + 3000 = 10{,}200\text{ m} \implies \text{speed}_{\text{avg}} = \frac{10{,}200}{5100} = 2.00\text{ m/s}$.
**Answer:** (a) $0.824\text{ m/s}$ south (**A**); (b) $2.00\text{ m/s}$ (**C**).

### Q2.2 — Average Speed & Velocity from $x(t)$ Graph (`Ch 2-3, p. 42` / `Worked p. 5`)
**Problem:** From $x(t)$ graph: $x(0)=0$, rises to $x(3)=3\text{ m}$, flat to $x(6)=3\text{ m}$, drops to $x(9)=1\text{ m}$. Find (a) average speed and (b) average velocity on $[0, 9.0\text{ s}]$.
**Steps:**
1. Segment distances: $|3-0| + |3-3| + |1-3| = 3 + 0 + 2 = 5.0\text{ m}$.
2. (a) $\text{speed}_{\text{avg}} = 5.0 / 9.0 = 0.56\text{ m/s}$.
3. (b) Net displacement $\Delta x = x(9) - x(0) = 1.0 - 0 = 1.0\text{ m} \implies v_{\text{avg}} = 1.0 / 9.0 = 0.11\text{ m/s}$.
**Answer:** (a) $0.56\text{ m/s}$; (b) $0.11\text{ m/s}$.

### Q2.3 — Maximum Dinner Stop Time (`Ch 2-3, p. 43` / `Worked p. 6`)
**Problem:** Fastest safe speed is $65\text{ mi/h}$. Longest dinner stop if you must travel $541\text{ mi}$ in $9.6\text{ h}$ total?
**Steps:**
1. Minimum driving time: $t_{\text{drive}} = \frac{541\text{ mi}}{65\text{ mi/h}} = 8.323\text{ h}$.
2. Subtract from total time: $t_{\text{stop}} = 9.6 - 8.323 = 1.28\text{ h} \approx 1.3\text{ h}$.
**Answer:** $1.3\text{ h}$ (**B**).

### Q2.4 — Displacement & Distance from $v(t)$ Graph (`Ch 2-3, p. 44` / `Worked p. 7`)
**Problem:** Basketball player's $v(t)$ graph over $10\text{ s}$: $(0,0)\to(2,4)\to(4,2)\to(8,2)\to(9,0)\to(10,-2)$. Find (a) net displacement and (b) total distance.
**Steps:**
1. Compute signed areas under $v(t)$:
   - $[0,2]$ triangle: $\frac{1}{2}(2)(4) = +4\text{ m}$.
   - $[2,4]$ trapezoid: $\frac{1}{2}(4+2)(2) = +6\text{ m}$.
   - $[4,8]$ rectangle: $(4)(2) = +8\text{ m}$.
   - $[8,9]$ triangle: $\frac{1}{2}(1)(2) = +1\text{ m}$.
   - $[9,10]$ negative triangle: $\frac{1}{2}(1)(-2) = -1\text{ m}$.
2. (a) Net displacement $= 4 + 6 + 8 + 1 - 1 = 18\text{ m}$.
3. (b) Total distance $= 4 + 6 + 8 + 1 + |-1| = 20\text{ m}$.
**Answer:** (a) $18\text{ m}$; (b) $20\text{ m}$.

### Q2.5 — Calculus Kinematics (`Ch 2-3, p. 45` / `Worked p. 8–9`)
**Problem:** $x(t) = at^3 - bt^2 + ct - d$ with $a=3.6\text{ m/s}^3, b=4.0\text{ m/s}^2, c=60\text{ m/s}, d=7.0\text{ m}$. Find (a) instantaneous acceleration at $t=2.4\text{ s}$ and (b) average acceleration over $[0, 2.4\text{ s}]$.
**Steps:**
1. Differentiate twice: $v(t) = 3at^2 - 2bt + c$; $a(t) = 6at - 2b$.
2. (a) $a(2.4) = 6(3.6)(2.4) - 2(4.0) = 51.84 - 8.0 = 43.84 \approx 44\text{ m/s}^2$.
3. (b) $v(0) = 60\text{ m/s}$; $v(2.4) = 3(3.6)(2.4)^2 - 2(4.0)(2.4) + 60 = 103.0\text{ m/s}$.
4. $a_{\text{avg}} = \frac{v(2.4) - v(0)}{2.4 - 0} = \frac{43.0}{2.4} = 17.9 \approx 18\text{ m/s}^2$.
**Answer:** (a) $44\text{ m/s}^2$; (b) $18\text{ m/s}^2$.

---

## 2. Constant Acceleration & Free Fall

### Q2.6 — Quarter-Mile Dragster (`Ch 2-3, pp. 23, 46` / `Worked p. 11`)
**Problem:** Dragster starts from rest ($v_0=0$) and travels $1/4\text{ mi}$ in $6.70\text{ s}$ with constant acceleration. Find final velocity in $\text{mi/h}$.
**Steps:**
1. Use acceleration-free kinematic equation: $\Delta x = \frac{1}{2}(v_0 + v_f)t$.
2. Solve for $v_f$: $v_f = \frac{2\Delta x}{t} = \frac{2(0.25\text{ mi})}{6.70\text{ s}} \times \frac{3600\text{ s}}{1\text{ h}} = 268.7\text{ mi/h}$.
**Answer:** $269\text{ mi/h}$ (**B**).

### Q2.7 — Second-Second Displacement (`Ch 2-3, p. 47` / `Worked p. 13–14`)
**Problem:** Object starts from rest at $t=0$ with constant $a$ in $+x$. It travels $12.0\text{ m}$ between $t=1.00\text{ s}$ and $t=2.00\text{ s}$. Find $a$.
**Steps:**
1. Position formula: $x(t) = \frac{1}{2}at^2$.
2. Displacement in $[1, 2]$: $x(2) - x(1) = \frac{1}{2}a(2^2 - 1^2) = \frac{3}{2}a = 12.0\text{ m}$.
3. Solve: $a = \frac{24.0}{3} = 8.00\text{ m/s}^2$.
**Answer:** $8.00\text{ m/s}^2$ (**E**).

### Q2.8 — Reaction Time + Braking to Stop Sign (`Ch 2-3, pp. 24, 48` / `Worked p. 15`)
**Problem:** Car is $200\text{ m}$ from stop sign at $40.0\text{ m/s}$. Reaction time is $0.200\text{ s}$. Find magnitude of constant braking acceleration to stop at the sign.
**Steps:**
1. Stage 1 (reaction, $a=0$): $x_1 = v_0 t_r = (40.0)(0.200) = 8.0\text{ m}$.
2. Remaining stopping distance: $\Delta x_2 = 200 - 8.0 = 192\text{ m}$.
3. Stage 2 ($v_f = 0$): $0 = v_0^2 + 2a\Delta x_2 \implies |a| = \frac{40.0^2}{2(192)} = 4.17\text{ m/s}^2$.
**Answer:** $4.17\text{ m/s}^2$ (**C**).

### Q2.9 — Foul Ball Straight Up (`Ch 2-3, pp. 25, 49` / `Worked p. 16`)
**Problem:** Hit straight up at $v_0 = 30.0\text{ m/s}$. Find (a) time to max height, (b) max height, (c) times at $y=25.0\text{ m}$, (d) why two answers.
**Steps:**
1. Set $+y$ up, $a_y = -9.81\text{ m/s}^2$.
2. (a) At apex $v_y = 0$: $t_{\text{apex}} = \frac{30.0}{9.81} = 3.06\text{ s}$.
3. (b) $y_{\max} = \frac{v_0^2}{2g} = \frac{900}{19.62} = 45.9\text{ m}$.
4. (c) $25.0 = 30.0t - 4.905t^2 \implies 4.905t^2 - 30.0t + 25.0 = 0 \implies t = \frac{30 \pm \sqrt{900 - 490.5}}{9.81} = 0.995\text{ s},\; 5.12\text{ s}$ (5.13 s with $g=9.80$).
5. (d) First time is passing $25\text{ m}$ going upward; second time is passing it coming back down.
**Answer:** (a) $3.06\text{ s}$; (b) $45.9\text{ m}$; (c) $0.995\text{ s}$ and $5.13\text{ s}$.

### Q2.10 — Flagpole Height by Timing (`Ch 2-3, p. 50` / `Worked p. 17–18`)
**Problem:** Ball thrown straight up passes flagpole top at $t_1 = 0.50\text{ s}$ and again at $t_2 = 4.1\text{ s}$. Find pole height.
**Steps:**
1. By symmetry of free fall, apex time is midpoint: $t_{\text{apex}} = \frac{t_1 + t_2}{2} = \frac{0.50 + 4.1}{2} = 2.30\text{ s}$.
2. Initial velocity: $v_0 = g t_{\text{apex}} = (9.81)(2.30) = 22.56\text{ m/s}$.
3. Height at $t_1 = 0.50\text{ s}$: $h = v_0 t_1 - \frac{1}{2}gt_1^2 = (22.56)(0.50) - 4.905(0.25) = 10.05\text{ m}$ (or directly $h = \frac{1}{2}g t_1 t_2 = 10.05\text{ m}$).
**Answer:** $10\text{ m}$ (**A**).

---

## 3. Two-Dimensional Motion & Projectiles

### Q2.11 — Distance Between Two Moving Objects (`Ch 2-3, p. 51` / `Worked p. 19`)
**Problem:** $\vec{r}_A(t) = 3t\hat{i} + t^2\hat{j}$, $\vec{r}_B(t) = 4t\hat{i} - t^2\hat{j}$. Find distance between $A$ and $B$ at $t=3.00\text{ s}$.
**Steps:**
1. Relative position: $\Delta\vec{r} = \vec{r}_B - \vec{r}_A = t\hat{i} - 2t^2\hat{j}$.
2. At $t=3.00\text{ s}$: $\Delta\vec{r} = 3\hat{i} - 18\hat{j}\text{ m}$.
3. Distance: $|\Delta\vec{r}| = \sqrt{3^2 + (-18)^2} = \sqrt{333} = 18.25\text{ m}$.
**Answer:** $18.3\text{ m}$ (**C**).

### Q2.12 — 2D Acceleration Magnitude from $\vec{r}(t)$ (`Ch 2-3, p. 52` / `Worked p. 20`)
**Problem:** $\vec{r}(t) = (2 + 3t)\hat{i} + (3 - 2t^2)\hat{j}$. Find $|\vec{a}|$ at $t=2.00\text{ s}$.
**Steps:**
1. Differentiate: $\vec{v}(t) = 3\hat{i} - 4t\hat{j}$; $\vec{a}(t) = -4.00\hat{j}\text{ m/s}^2$.
2. Magnitude: $|\vec{a}| = 4.00\text{ m/s}^2$ (constant).
**Answer:** $4.00\text{ m/s}^2$ (**D**).

### Q2.13 — TV Tube Electron Deflector (`Ch 2-3, p. 53` / `Worked p. 21`)
**Problem:** Electron enters with $v_{0x} = 3.0\times 10^6\text{ m/s}, v_{0y}=0$, travels $\Delta x = 17.0\text{ cm}$ and $\Delta y = 40.0\text{ cm}$ upward ($a_x = 0$, ignore gravity). Find $a_y$.
**Steps:**
1. Time of flight from $x$: $t = \frac{0.170}{3.0\times 10^6} = 5.667\times 10^{-8}\text{ s}$.
2. Vertical motion: $\Delta y = \frac{1}{2}a_y t^2 \implies a_y = \frac{2(0.400)}{(5.667\times 10^{-8})^2} = 2.49\times 10^{14}\text{ m/s}^2$.
**Answer:** $2.5 \times 10^{14}\text{ m/s}^2$ (**A**).

### Q2.14 — Hockey Puck Off Table (`Ch 2-3, pp. 29, 54` / `Worked p. 23–25`)
**Problem:** Puck slides horizontally off $2.00\text{ m}$ table at $20.0\text{ m/s}$. Find (a) impact speed, (b) distance from table edge A to impact, (c) impact angle below horizontal.
**Steps:**
1. Vertical impact velocity: $v_{fy} = -\sqrt{2gh} = -\sqrt{2(9.81)(2.00)} = -6.264\text{ m/s}$; $v_{fx} = 20.0\text{ m/s}$.
2. (a) Speed: $v_f = \sqrt{20.0^2 + 6.264^2} = 20.96 \approx 21.0\text{ m/s}$.
3. (b) Fall time: $t = \sqrt{2h/g} = 0.6386\text{ s}$. Horizontal distance $x = 20.0(0.6386) = 12.77\text{ m}$. Straight-line distance from A to landing point: $\sqrt{12.77^2 + 2.00^2} = 12.93\text{ m} \approx 12.9\text{ m}$ *(Note: the slide's printed answer 12.9 m is the straight-line distance from A; the worked notes computed horizontal distance 12.8 m)*.
4. (c) $\theta = \tan^{-1}(6.264/20.0) = 17.4^\circ$ below horizontal.
**Answer:** (a) $21.0\text{ m/s}$; (b) $12.9\text{ m}$ (straight-line) / $12.8\text{ m}$ (horizontal); (c) $17.4^\circ$.

### Q2.15 — Rock Time to Max Height (`Ch 2-3, p. 55` / `Worked p. 26`)
**Problem:** Thrown at $2.15\text{ m/s}$ at $30.0^\circ$ above horizontal. Time to max height?
**Steps:**
1. $v_{0y} = 2.15\sin 30^\circ = 1.075\text{ m/s}$.
2. At apex $v_y = 0$: $t = \frac{1.075}{9.81} = 0.110\text{ s}$.
**Answer:** $0.110\text{ s}$ (**A**).

### Q2.16 — Hobby Rocket Launch Angle from $H$ and $R$ (`Ch 2-3, p. 56` / `Worked p. 27–28`)
**Problem:** Reaches max height $H = 72.3\text{ m}$ and lands at level range $R = 111\text{ m}$. Find launch angle $\theta$.
**Steps:**
1. From $H = \frac{v_{0y}^2}{2g}$ and $R = \frac{2v_{0x}v_{0y}}{g}$, take the ratio: $\frac{H}{R} = \frac{v_{0y}}{4v_{0x}} = \frac{\tan\theta}{4}$.
2. Solve: $\tan\theta = \frac{4H}{R} = \frac{4(72.3)}{111} = 2.6054 \implies \theta = 69.0^\circ$.
**Answer:** $69.0^\circ$ (**A**).

### Q2.17 — Ball Thrown from $2.00\text{ m}$ Height (`Ch 2-3, pp. 30, 57` / `Worked p. 29`)
**Problem:** Thrown at $20.0\text{ m/s}$, $60.0^\circ$ above horizontal, from $y_0 = 2.00\text{ m}$. Find flight time.
**Steps:**
1. $v_{0y} = 20.0\sin 60^\circ = 17.32\text{ m/s}$.
2. Set $y = 0$: $0 = 2.00 + 17.32t - 4.905t^2 \implies 4.905t^2 - 17.32t - 2.00 = 0$.
3. Positive root: $t = \frac{17.32 + \sqrt{300 + 39.24}}{9.81} = 3.64\text{ s}$.
**Answer:** $3.64\text{ s}$ (**E**).

### Q2.18 — Airplane Package Drop (`Ch 2-3, p. 58` / `Worked p. 30–31`)
**Problem:** Plane flies level at $200\text{ m/s}$ at altitude $800\text{ m}$. Find (a) horizontal release distance before target, (b) impact angle below horizontal.
**Steps:**
1. Fall time: $t = \sqrt{2(800)/9.81} = 12.77\text{ s}$.
2. (a) $x = v_{0x}t = (200)(12.77) = 2554\text{ m} \approx 2.56\text{ km}$.
3. (b) $v_{fy} = -gt = -125.3\text{ m/s} \implies \theta = \tan^{-1}(125.3/200) = 32.1^\circ$ below horizontal.
**Answer:** (a) $2.56\text{ km}$; (b) $32.1^\circ$ below horizontal.

### Q2.19 — Stone Thrown Downward from Cliff (`Ch 2-3, p. 59` / `Worked p. 32–33`)
**Problem:** Thrown at $25.0\text{ m/s}$ at $40.0^\circ$ from the vertical cliff face; hits ground in $3.75\text{ s}$. Find (a) cliff height, (b) horizontal landing distance, (c) impact speed.
**Steps:**
1. Angle is with the vertical: $v_{0x} = 25.0\sin 40^\circ = 16.07\text{ m/s}$; $v_{0y} = -25.0\cos 40^\circ = -19.15\text{ m/s}$.
2. (a) $0 = h - 19.15(3.75) - 4.905(3.75)^2 \implies h = 71.81 + 68.98 = 140.8 \approx 141\text{ m}$.
3. (b) $x = 16.07(3.75) = 60.3\text{ m}$.
4. (c) $v_{fy} = -19.15 - 9.81(3.75) = -55.94\text{ m/s}$; $v_f = \sqrt{16.07^2 + 55.94^2} = 58.2\text{ m/s}$.
**Answer:** (a) $141\text{ m}$; (b) $60.3\text{ m}$; (c) $58.2\text{ m/s}$.

---

## 4. Uniform Circular Motion

### Q2.20 — Whirling Ball on Cable (`Ch 2-3, pp. 39, 60` / `Worked p. 34`)
**Problem:** Radius $r = 2.00\text{ m}$, makes $7.00\text{ rev}$ every $10.0\text{ s}$. Find centripetal acceleration $a_c$.
**Steps:**
1. Period: $T = 10.0 / 7.00 = 1.4286\text{ s}$.
2. $a_c = \frac{4\pi^2 r}{T^2} = \frac{4\pi^2(2.00)}{1.4286^2} = 38.7\text{ m/s}^2$.
**Answer:** $38.7\text{ m/s}^2$ (**B**).

### Q2.21 — Earth-Orbiting Satellite (`Ch 2-3, pp. 38, 61` / `Worked p. 35`)
**Problem:** Altitude $h = 1.50\times 10^7\text{ m}$, $R_E = 6.38\times 10^6\text{ m}$, period $T = 8.65\text{ h}$. Find $a_c$.
**Steps:**
1. Orbital radius from Earth's center: $r = R_E + h = 2.138\times 10^7\text{ m}$.
2. Period in seconds: $T = 8.65 \times 3600 = 31{,}140\text{ s}$.
3. $a_c = \frac{4\pi^2 r}{T^2} = \frac{4\pi^2(2.138\times 10^7)}{31{,}140^2} = 0.870\text{ m/s}^2$.
**Answer:** $0.870\text{ m/s}^2$ (**B**).

### Q2.22 — Wind Turbine Blade Tip Fragment (`Ch 2-3, p. 62` / `Worked p. 36–38`)
**Problem:** Two-bladed propeller on $20\text{ m}$ pylon, blade length $12\text{ m}$, period $T = 1.2\text{ s}$. Tip breaks off at top (vertical) and flies horizontally to ground at $P$. Find (a) horizontal distance to $P$, (b) impact angle with respect to the vertical.
**Steps:**
1. Launch speed: $v_{0x} = \frac{2\pi r}{T} = \frac{2\pi(12)}{1.2} = 62.83\text{ m/s}$; $v_{0y} = 0$.
2. Launch height: $y_0 = 20 + 12 = 32\text{ m}$.
3. Fall time: $t = \sqrt{\frac{2(32)}{9.81}} = 2.554\text{ s}$.
4. (a) $x = (62.83)(2.554) = 160.5 \approx 160\text{ m}$.
5. (b) $v_{fy} = -gt = -(9.81)(2.554) = -25.06\text{ m/s}$. Angle with vertical: $\theta = \tan^{-1}\left(\frac{|v_{fx}|}{|v_{fy}|}\right) = \tan^{-1}\left(\frac{62.83}{25.06}\right) = 68.3^\circ \approx 68^\circ$.
   *(Note: Handwritten `Chapter_2-3.pdf` p. 38 accidentally plugged $t^2 = 6.52$ into $v_{fy} = -gt$ first, giving $44.5^\circ$, before correcting $v_{fy}$ to $-25\text{ m/s}$ without recomputing $\arctan$. The correct answer is **$68^\circ$**, matching `Chapter-2-3.pdf` p. 62.)*
**Answer:** (a) $160\text{ m}$; (b) $68^\circ$ from vertical.
