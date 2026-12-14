# Chapters 6 & 7: Work, Kinetic Energy, Potential Energy, Conservation of Energy & Power

**Sources:** `Chapter_6-7.pdf` (62 pages) and `Chapter_6_7.pdf` (30 worked pages) — **41 unique problems** (deduplicated across both decks).

## Core Equations & Solving Framework
- **Work by a constant force:** $W = \vec{F}\cdot\vec{s} = Fs\cos\phi = F_x s_x + F_y s_y + F_z s_z$
- **Work by a variable force:** $W = \int_{x_1}^{x_2} F_x\,dx$ (area under the $F_x$ vs. $x$ curve)
- **Spring force & elastic potential energy:** $F_s = -kx$, $U_{\text{el}} = \frac{1}{2}kx^2$, $W_{\text{on spring}} = \frac{1}{2}k(x_2^2 - x_1^2)$
- **Work–Energy Theorem:** $W_{\text{tot}} = \Delta K = \frac{1}{2}mv_2^2 - \frac{1}{2}mv_1^2$
- **Energy Conservation (with non-conservative work):** $K_1 + U_1 + W_{\text{other}} = K_2 + U_2$
- **Power:** $P_{\text{avg}} = \frac{\Delta W}{\Delta t}$, $P = \frac{dW}{dt} = \vec{F}\cdot\vec{v}$ ($1\text{ hp} = 746\text{ W}$)
- **Force from Potential Energy:** $F_x = -\frac{dU}{dx}$, $\vec{F} = -\nabla U$

---

### Q6.1 — Work from a Force vs. Position Graph (`Chapter_6-7 p.9`, `Worked p.3`)
**Given:** $F_x(x)$ rises linearly from $0$ to $10\text{ N}$ on $0\to 4\text{ m}$, stays constant at $10\text{ N}$ on $4\to 6\text{ m}$, and ramps linearly down from $10\text{ N}$ to $0$ on $6\to 12\text{ m}$.  
**Find:** Work done from (a) $4\text{ m}$ to $6\text{ m}$, and (b) $6\text{ m}$ to $12\text{ m}$.  
**Steps:**
1. Work equals the area under the $F_x(x)$ curve.
2. **(a)** Rectangle from $4\text{ m}$ to $6\text{ m}$: $W = (6 - 4)(10) = \mathbf{20\text{ J}}$.
3. **(b)** Triangle from $6\text{ m}$ to $12\text{ m}$: $W = \frac{1}{2}(12 - 6)(10) = \mathbf{30\text{ J}}$.

---

### Q6.2 — Steve Pushing Stalled Cars (`Chapter_6-7 p.10`)
**Given:** (a) $F = 210\text{ N}$ at $30^\circ$ to displacement $s = 18\text{ m}$. (b) $\vec{F} = 160\hat{i} - 40\hat{j}\text{ N}$, $\vec{s} = 14\hat{i} + 11\hat{j}\text{ m}$.  
**Find:** Work done in each case.  
**Steps:**
1. **(a)** $W = Fs\cos\phi = (210)(18)\cos 30^\circ = 3273.6\text{ J} \approx \mathbf{3.3\text{ kJ}}$.
2. **(b)** $W = \vec{F}\cdot\vec{s} = (160)(14) + (-40)(11) = 2240 - 440 = \mathbf{1800\text{ J}}$.

---

### Q6.3 — Tractor Pulling a Sled (`Chapter_6-7 p.12`)
**Given:** Level displacement $s = 20\text{ m}$; sled weight $w = 14{,}700\text{ N}$; tractor pull $F_T = 5000\text{ N}$ at $36.9^\circ$ above horizontal; friction $f = 3500\text{ N}$.  
**Find:** Work done by each force and total work.  
**Steps:**
1. Weight and normal force are perpendicular to horizontal motion: $W_g = \mathbf{0}$, $W_n = \mathbf{0}$.
2. Tractor force: $W_T = F_T s\cos 36.9^\circ = (5000)(20)(0.800) = \mathbf{80{,}000\text{ J}}$.
3. Friction opposes motion ($\phi = 180^\circ$): $W_f = -fs = -(3500)(20) = \mathbf{-70{,}000\text{ J}}$.
4. Total work: $W_{\text{tot}} = 80{,}000 - 70{,}000 = \mathbf{10{,}000\text{ J}}$.

---

### Q6.4 — Pile Driver Hammerhead (`Chapter_6-7 p.17`)
**Given:** $m = 200\text{ kg}$ dropped $3.00\text{ m}$ onto an I-beam, driving it $7.4\text{ cm}$ ($0.074\text{ m}$) further into the ground. Constant rail friction $f = 60\text{ N}$ throughout.  
**Find:** (a) Speed just before striking the I-beam; (b) average upward force exerted by the I-beam.  
**Steps:**
1. **(a)** From release to impact ($s_1 = 3.00\text{ m}$), apply $W_{\text{tot}} = \Delta K$:
   $$(mg - f)s_1 = \frac{1}{2}mv^2 \implies (1962 - 60)(3.00) = 100v^2 \implies v = \mathbf{7.55\text{ m/s}}.$$
2. **(b)** From release to full stop ($s_{\text{tot}} = 3.074\text{ m}$, $\Delta K = 0$):
   $$(mg - f)(3.074) - F_{\text{beam}}(0.074) = 0 \implies F_{\text{beam}} = \frac{(1902)(3.074)}{0.074} = \mathbf{7.9 \times 10^4\text{ N}\;(79\text{ kN})}.$$

---

### Q6.5 — Bathroom Scale Spring (`Chapter_6-7 p.20`)
**Given:** $600\text{ N}$ woman compresses the spring by $x = 1.0\text{ cm} = 0.010\text{ m}$.  
**Find:** Spring constant $k$ and work done on the spring.  
**Steps:**
1. Hooke's law: $k = \frac{F}{x} = \frac{600}{0.010} = \mathbf{6.0 \times 10^4\text{ N/m}}$.
2. Work done compressing the spring: $W = \frac{1}{2}kx^2 = \frac{1}{2}(6.0\times 10^4)(0.010)^2 = \mathbf{3.0\text{ J}}$.

---

### Q6.6 — Air-Track Glider Attached to a Spring (`Chapter_6-7 p.21`)
**Given:** $m = 0.100\text{ kg}$, $k = 20.0\text{ N/m}$, initial speed $v_1 = 1.50\text{ m/s}$ at $x=0$.  
**Find:** Maximum stretch $d$ if (a) frictionless, (b) $\mu_k = 0.47$.  
**Steps:**
1. **(a)** Frictionless: $\frac{1}{2}kd^2 = \frac{1}{2}mv_1^2 \implies d = v_1\sqrt{\frac{m}{k}} = 1.50\sqrt{\frac{0.100}{20.0}} = \mathbf{0.106\text{ m}}$.
2. **(b)** With kinetic friction $f_k = \mu_k mg = (0.47)(0.100)(9.81) = 0.461\text{ N}$:
   $$\frac{1}{2}kd^2 + f_k d = \frac{1}{2}mv_1^2 \implies 10d^2 + 0.461d - 0.1125 = 0.$$
   Taking the positive quadratic root: $d = \frac{-0.461 + \sqrt{0.461^2 + 4.5}}{20} = \mathbf{0.0856\text{ m}}$.

---

### Q6.7 — Airbus A380 Jet Engines (`Chapter_6-7 p.24`)
**Given:** Thrust per engine $F = 322{,}000\text{ N}$ at $v = 250\text{ m/s}$.  
**Find:** Power output per engine in watts and horsepower.  
**Steps:**
1. $P = Fv = (322{,}000)(250) = \mathbf{8.05 \times 10^7\text{ W}}$.
2. Convert to hp: $P = \frac{8.05\times 10^7}{746} \approx \mathbf{1.08 \times 10^5\text{ hp}}$.

---

### Q6.8 — Runner Climbing Willis Tower (`Chapter_6-7 p.25`)
**Given:** $m = 50.0\text{ kg}$, height $h = 443\text{ m}$, time $t = 15.0\text{ min} = 900\text{ s}$.  
**Find:** Average power output.  
**Steps:**
1. $P_{\text{avg}} = \frac{mgh}{t} = \frac{(50.0)(9.81)(443)}{900} = \mathbf{241\text{ W}} = 0.241\text{ kW} = \mathbf{0.324\text{ hp}}$.

---

### Q6.9 — Throwing a Baseball Straight Up (`Chapter_6-7 p.31`)
**Given:** $m = 0.145\text{ kg}$, hand pushes upward over $d = 0.50\text{ m}$, leaving hand at $v_2 = 20.0\text{ m/s}$.  
**Find:** (a) Average upward force from hand; (b) ball's speed at $y_3 = 15.0\text{ m}$ above release point.  
**Steps:**
1. **(a)** Work–energy during throw: $(F_{\text{hand}} - mg)d = \frac{1}{2}mv_2^2 \implies F_{\text{hand}} = mg + \frac{mv_2^2}{2d} = 1.42 + \frac{0.145(400)}{1.00} = \mathbf{59.4\text{ N}}$.
2. **(b)** Energy conservation in flight: $v_3 = \sqrt{v_2^2 - 2gy_3} = \sqrt{400 - 2(9.81)(15.0)} = \mathbf{10.3\text{ m/s}}$.

---

### Q6.10 — Throckmorton on a Quarter-Circle Skate Ramp (`Chapter_6-7 p.32`)
**Given:** Frictionless quarter-circle ramp of radius $R = 3.00\text{ m}$, mass $m = 25.0\text{ kg}$ starting from rest at top.  
**Find:** (a) Speed at bottom; (b) normal force at bottom.  
**Steps:**
1. **(a)** $mgR = \frac{1}{2}mv^2 \implies v = \sqrt{2gR} = \sqrt{2(9.81)(3.00)} = \mathbf{7.67\text{ m/s}}$.
2. **(b)** Circular motion at bottom: $n - mg = \frac{mv^2}{R} = 2mg \implies n = 3mg = 3(25.0)(9.81) = \mathbf{736\text{ N}}$.

---

### Q6.11 — Crate Sliding Up and Back Down a Rough Ramp (`Chapter_6-7 p.33`)
**Given:** $m = 12\text{ kg}$, $v_1 = 5.0\text{ m/s}$, slides $s = 1.6\text{ m}$ up a $30^\circ$ incline ($h = 1.6\sin 30^\circ = 0.80\text{ m}$) and momentarily stops.  
**Find:** (a) Constant friction force $f$; (b) speed when it returns to the bottom.  
**Steps:**
1. **(a)** Going up: $\frac{1}{2}mv_1^2 - fs = mgh \implies f = \frac{\frac{1}{2}(12)(25) - (12)(9.81)(0.80)}{1.6} = \frac{150 - 94.18}{1.6} = \mathbf{34.9\text{ N} \approx 35\text{ N}}$.
2. **(b)** Coming down: $mgh - fs = \frac{1}{2}mv_3^2 \implies \frac{1}{2}(12)v_3^2 = 94.18 - 55.82 = 38.35\text{ J} \implies v_3 = \mathbf{2.53\text{ m/s}}$.

---

### Q6.12 — Falling Elevator Cushioning Spring (`Chapter_6-7 p.34`)
**Given:** $m = 2000\text{ kg}$ ($mg = 19{,}600\text{ N}$), speed $v_1 = 4.00\text{ m/s}$ at spring contact, compresses spring $d = 2.00\text{ m}$ to stop; constant clamp friction $f = 17{,}000\text{ N}$.  
**Find:** Required spring constant $k$.  
**Steps:**
1. Set $y=0$ at the lowest point ($y_1 = d = 2.00\text{ m}$):
   $$\frac{1}{2}mv_1^2 + mgd - fd = \frac{1}{2}kd^2.$$
2. Substitute: $16{,}000 + (19{,}600 - 17{,}000)(2.00) = 2.00k \implies 21{,}200 = 2.00k \implies k = \mathbf{1.06 \times 10^4\text{ N/m}}$.

---

### Q6.13 — Force from a 2D Potential Energy Function (`Chapter_6-7 p.36`)
**Given:** $U(x,y) = \frac{1}{2}k(x^2 + y^2)$.  
**Find:** Force vector $\vec{F}$ and magnitude $|\vec{F}|$.  
**Steps:**
1. $F_x = -\frac{\partial U}{\partial x} = -kx$, $F_y = -\frac{\partial U}{\partial y} = -ky$.
2. $\vec{F} = \mathbf{-kx\hat{i} - ky\hat{j} = -k\vec{r}}$, with magnitude $|\vec{F}| = \mathbf{kr}$ directed toward the origin.

---

### Q6.14 — Three Forces on a Frictionless Incline (`Chapter_6-7 p.38`, `Worked p.2`)
**Given:** Block moves $s = 0.600\text{ m}$ up a $30^\circ$ incline under $F_1 = 20\text{ N}$ (parallel up ramp), $F_2 = 40\text{ N}$ (horizontal, $30^\circ$ to ramp), and $F_3 = 10\text{ N}$ (perpendicular into ramp).  
**Find:** Work done by each force.  
**Steps:**
1. $W_1 = (20)(0.600)\cos 0^\circ = \mathbf{12.0\text{ J}}$.
2. $W_2 = (40)(0.600)\cos 30^\circ = \mathbf{20.8\text{ J}}$.
3. $W_3 = (10)(0.600)\cos 90^\circ = \mathbf{0\text{ J}}$.

---

### Q6.15 — Work by Gravity on a 700-kg Crate (`Worked p.4`)
**Given:** $m = 700\text{ kg}$ crate pushed $s = 3.00\text{ m}$ up a rough $30^\circ$ incline by horizontal force $P = 5600\text{ N}$; speed increases $1.40\to 2.50\text{ m/s}$.  
**Find:** Work done by gravity.  
**Steps:**
1. Gravitational work depends only on vertical height change $\Delta y = s\sin 30^\circ = 1.50\text{ m}$:
   $$W_g = -mg\Delta y = -(700)(9.81)(1.50) = \mathbf{-10{,}300\text{ J}} \quad (-10{,}290\text{ J}\text{ using }g=9.8).$$
> **Erratum Note:** The handwritten solution on `Chapter_6_7.pdf p.4` tried to back-calculate $W_g$ via $\Delta K - W_P$ while omitting friction work $W_f$, arriving at $-13{,}048\text{ J}$. Because friction is present on a *rough* incline, direct evaluation $W_g = -mgs\sin\theta$ is required.

---

### Q6.16 — Dot Product Work (`Worked p.5`)
**Given:** $\vec{F} = 12\hat{i} - 10\hat{j}\text{ N}$, $\vec{r} = 13\hat{i} + 11\hat{j}\text{ m}$.  
**Find:** Work done.  
**Steps:**
1. $W = (12)(13) + (-10)(11) = 156 - 110 = \mathbf{46\text{ J}}$ (**A**).

---

### Q6.17 — Spring Pulling an Accelerating Mass (`Chapter_6-7 p.39`, `Worked p.6`)
**Given:** $k = 45\text{ N/m}$, stretch $x = 0.88\text{ m}$, horizontal frictionless acceleration $a = 2.0\text{ m/s}^2$.  
**Find:** Mass $m$.  
**Steps:**
1. $F_s = kx = ma \implies m = \frac{kx}{a} = \frac{(45)(0.88)}{2.0} = 19.8 \approx \mathbf{20\text{ kg}}$ (**A**).

---

### Q6.18 — Two Blocks & Two Springs in Uniform Circular Motion (`Chapter_6-7 p.40`, `Worked p.7–8`)
**Given:** $m_A = 0.40\text{ kg}$ at $r_A = 0.60\text{ m}$, $m_B = 0.30\text{ kg}$ at $r_B = 1.00\text{ m}$, $v_B = 2.0\text{ m/s}$, outer spring 2 stretches $x_2 = 0.060\text{ m}$, inner spring 1 has $k_1 = 30\text{ N/m}$.  
**Find:** (a) $k_2$; (b) unstretched length $L_{0,1}$ of spring 1.  
**Steps:**
1. **(a)** On block B, only spring 2 pulls inward: $k_2 x_2 = \frac{m_B v_B^2}{r_B} \implies k_2 = \frac{(0.30)(4.0)}{(1.00)(0.060)} = \mathbf{20\text{ N/m}}$ ($F_2 = 1.20\text{ N}$).
2. **(b)** Common angular speed $\omega = \frac{v_B}{r_B} = 2.0\text{ rad/s}$. On block A, spring 1 pulls inward and spring 2 pulls outward:
   $$F_1 - F_2 = m_A\omega^2 r_A \implies F_1 = (0.40)(4.0)(0.60) + 1.20 = 0.96 + 1.20 = 2.16\text{ N}.$$
3. Stretch of spring 1: $x_1 = \frac{2.16}{30} = 0.072\text{ m} \implies L_{0,1} = r_A - x_1 = 0.60 - 0.072 = \mathbf{0.53\text{ m}}$.
> **Note:** `Worked p.7–8` omitted $F_2$ on block A and obtained $0.57\text{ m}$; the full coupled FBD gives $0.53\text{ m}$ (matching `Chapter_6-7 p.40`).

---

### Q6.19 — Tiring Person Variable Force (`Chapter_6-7 p.41`, `Worked p.9`)
**Given:** Constant $60.0\text{ N}$ over the first $6.88\text{ m}$, then decreasing linearly from $60.0\text{ N}$ to $0$ over the next $6.88\text{ m}$.  
**Find:** Total work done.  
**Steps:**
1. $W = (60.0)(6.88) + \frac{1}{2}(60.0)(6.88) = 412.8 + 206.4 = \mathbf{619\text{ J}}$ (**A**).

---

### Q6.20 — Work to Stretch a Spring (`Chapter_6-7 p.42`, `Worked p.10`)
**Given:** $W = 49\text{ J}$ stretches a spring from length $1.4\text{ m}$ to $2.9\text{ m}$.  
**Find:** Spring constant $k$.  
**Steps:**
1. **Interpretation 1 (unstretched length $L_0 = 1.4\text{ m}$, `Worked p.10`):** $\Delta x = 2.9 - 1.4 = 1.5\text{ m}$, so $k = \frac{2W}{(\Delta x)^2} = \frac{98}{2.25} = \mathbf{44\text{ N/m}}$ (**B**).
2. **Interpretation 2 (extensions $x_1 = 1.4\text{ m}$ to $x_2 = 2.9\text{ m}$ from $L_0$, `Chapter_6-7 p.42`):** $W = \frac{1}{2}k(2.9^2 - 1.4^2) = 3.225k \implies k = \frac{49}{3.225} = \mathbf{15\text{ N/m}}$ (**A**).
> **Note:** Because the problem wording is ambiguous on whether $1.4\text{ m}$ is the natural length or an initial extension, both answer keys appear in the two course PDFs.

---

### Q6.21 — Cube Between Two Pre-Stretched Springs (`Chapter_6-7 p.43`, `Worked p.11`)
**Given:** Two identical springs ($L_0 = 0.25\text{ m}$, $k = 300\text{ N/m}$) each stretched to $L = 0.36\text{ m}$ ($x_0 = 0.11\text{ m}$) on opposite sides of a cube. Cube is displaced by $D = 0.020\text{ m}$.  
**Find:** Work done by external pulling force.  
**Steps:**
1. One spring stretches to $x_0 + D$ and the other relaxes to $x_0 - D$:
   $$W_P = \Delta U_s = \frac{1}{2}k\big[(x_0 + D)^2 + (x_0 - D)^2 - 2x_0^2\big] = kD^2.$$
2. $W_P = (300)(0.020)^2 = \mathbf{0.12\text{ J}}$ (**A**).

---

### Q6.22 — Coefficient of Restitution & KE Loss (`Chapter_6-7 p.44`, `Worked p.12`)
**Given:** $e = \frac{v_{\text{out}}}{v_{\text{in}}} = 0.78$.  
**Find:** Percentage of kinetic energy lost on impact.  
**Steps:**
1. $\frac{K_{\text{out}}}{K_{\text{in}}} = e^2 = (0.78)^2 = 0.6084$.
2. Fraction lost: $1 - 0.6084 = 0.3916 \approx \mathbf{39\%}$ (**A**).

---

### Q6.23 — Sliding Box Coming to Rest (`Chapter_6-7 p.45`, `Worked p.15`)
**Given:** $m = 5.00\text{ kg}$, $v_i = 3.00\text{ m/s}$, stops in $s = 4.00\text{ m}$.  
**Find:** Coefficient of kinetic friction $\mu_k$.  
**Steps:**
1. $-\mu_k mgs = -\frac{1}{2}mv_i^2 \implies \mu_k = \frac{v_i^2}{2gs} = \frac{9.00}{2(9.81)(4.00)} = \mathbf{0.115}$ (**C**).

---

### Q6.24 — Connected Equal Masses on a Rough Incline (`Chapter_6-7 p.46`, `Worked p.29–30`)
**Given:** Two $24\text{ kg}$ boxes connected over a frictionless pulley; one hangs vertically, one slides up a $30^\circ$ incline with $\mu_k = 0.31$. Released from rest over $s = 1.6\text{ m}$.  
**Find:** Final speed $v_f$.  
**Steps:**
1. Apply work–energy to the two-box system ($M_{\text{tot}} = 2m$):
   $$(mg - mg\sin 30^\circ - \mu_k mg\cos 30^\circ)s = \frac{1}{2}(2m)v_f^2.$$
2. Cancel $m$: $v_f = \sqrt{g(1 - \sin 30^\circ - 0.31\cos 30^\circ)(1.6)} = \sqrt{9.81(0.2315)(1.6)} = \mathbf{1.9\text{ m/s}}$.

---

### Q6.25 — Vertical Spring Pulled Below Equilibrium (`Chapter_6-7 p.47`)
**Given:** $m = 4.00\text{ kg}$, $k = 1.00\text{ N/cm} = 100\text{ N/m}$. Pulled $2.00\text{ cm}$ below equilibrium and released.  
**Find:** Speed when $1.00\text{ cm}$ above the release point (i.e., $1.00\text{ cm}$ below equilibrium).  
**Steps:**
1. Measuring displacement $y$ from the loaded equilibrium position absorbs gravity into an effective spring potential $\frac{1}{2}ky^2$:
   $$\frac{1}{2}mv^2 = \frac{1}{2}k(y_1^2 - y_2^2) = \frac{1}{2}(100)(0.020^2 - 0.010^2) = 0.0150\text{ J}.$$
2. $v = \sqrt{\frac{2(0.0150)}{4.00}} = \mathbf{0.0866\text{ m/s}}$ (**D**).

---

### Q6.26 — Work by Friction on a 900-kg Crate (`Worked p.14`)
**Given:** $m = 900\text{ kg}$ pushed $s = 3.0\text{ m}$ up a rough $30^\circ$ incline by horizontal $P = 7200\text{ N}$; speed increases $1.2\to 2.3\text{ m/s}$.  
**Find:** Work done by friction $W_f$.  
**Steps:**
1. $\Delta K = \frac{1}{2}(900)(2.3^2 - 1.2^2) = 1732.5\text{ J}$.
2. $W_g = -mgs\sin 30^\circ = -(900)(9.81)(3.0)(0.5) = -13{,}243.5\text{ J}$.
3. $W_P = Ps\cos 30^\circ = (7200)(3.0)(0.8660) = 18{,}706.1\text{ J}$.
4. $W_f = \Delta K - W_g - W_P = 1732.5 + 13{,}243.5 - 18{,}706.1 = \mathbf{-3730\text{ J}}$ (**A**).

---

### Q6.27 — Power Running Up a Hillside (`Chapter_6-7 p.48`, `Worked p.16`)
**Given:** $m = 55.8\text{ kg}$, runs $s = 12.0\text{ m}$ up a $25.0^\circ$ slope in $t = 3.00\text{ s}$.  
**Find:** Average power in horsepower.  
**Steps:**
1. $P = \frac{mgs\sin 25.0^\circ}{t} = \frac{(55.8)(9.81)(12.0)(0.4226)}{3.00} = 925.4\text{ W}$.
2. $P = \frac{925.4}{746} = \mathbf{1.24\text{ hp}}$ (**A**).

---

### Q6.28 — Stereo Electricity Cost (`Chapter_6-7 p.49`, `Worked p.17`)
**Given:** Rate $\$0.0600/\text{kWh}$, power $120\text{ W} = 0.120\text{ kW}$, run $4.0\text{ h/day}$ for $4.0\text{ weeks}$ ($28\text{ days} \implies 112\text{ h}$).  
**Find:** Total cost.  
**Steps:**
1. Energy $= (0.120\text{ kW})(112\text{ h}) = 13.44\text{ kWh}$.
2. Cost $= (13.44)(\$0.0600) = \mathbf{\$0.81}$ (**A**).

---

### Q6.29 — Instantaneous Power from $W(t)$ (`Chapter_6-7 p.50`, `Worked p.18`)
**Given:** $W(t) = at^3$ with $a = 2.4\text{ J/s}^3$.  
**Find:** Instantaneous power at $t = 3.7\text{ s}$.  
**Steps:**
1. $P(t) = \frac{dW}{dt} = 3at^2 = 3(2.4)(3.7)^2 = 98.6 \approx \mathbf{99\text{ W}}$ (**A**).

---

### Q6.30 — Pulling Sister on a Swing (`Chapter_6-7 p.51`, `Worked p.13`)
**Given:** Work $W = 174\text{ J}$ slowly pulls swing of length $L = 5.10\text{ m}$ out to $\theta = 32.0^\circ$.  
**Find:** Sister's mass $m$.  
**Steps:**
1. Vertical rise: $h = L(1 - \cos 32.0^\circ) = 5.10(1 - 0.8480) = 0.7749\text{ m}$.
2. $W = mgh \implies m = \frac{174}{(9.81)(0.7749)} = \mathbf{22.9\text{ kg}}$ (**A**).

---

### Q6.31 — Athlete Stretching a Spring (`Chapter_6-7 p.52`, `Worked p.21`)
**Given:** $x = 40.0\text{ cm} = 0.400\text{ m}$, $k = 52.9\text{ N/cm} = 5290\text{ N/m}$.  
**Find:** Stored elastic potential energy.  
**Steps:**
1. $U_s = \frac{1}{2}kx^2 = \frac{1}{2}(5290)(0.400)^2 = \mathbf{423\text{ J}}$ (**A**).

---

### Q6.32 — Roller Coaster A–B–C (`Chapter_6-7 p.53`, `Worked p.19`)
**Given:** $m = 80\text{ kg}$, $v_A = 20\text{ m/s}$ at $y_A = 200\text{ m}$, $y_B = 0\text{ m}$, $y_C = 160\text{ m}$ (frictionless).  
**Find:** (a,b) Total mechanical energy; (c) $v_B$; (d) $v_C$.  
**Steps:**
1. $E = \frac{1}{2}(80)(20)^2 + (80)(9.81)(200) = 16{,}000 + 156{,}960 = \mathbf{1.73 \times 10^5\text{ J}}$.
2. At B: $v_B = \sqrt{\frac{2E}{m}} = \sqrt{400 + 2(9.81)(200)} = \mathbf{65.7\text{ m/s}}$.
3. At C: $v_C = \sqrt{v_A^2 + 2g(y_A - y_C)} = \sqrt{400 + 2(9.81)(40)} = \mathbf{34.4\text{ m/s}}$.

---

### Q6.33 — Reading a Potential Energy Curve (`Chapter_6-7 p.54`, `Worked p.20`)
**Given:** $m = 2.0\text{ kg}$; at $x = 0$, $U = 22\text{ J}$ and $K = 12\text{ J}$. From graph: $U(2.0) = 10\text{ J}$, $U(6.0) = 29\text{ J}$.  
**Find:** (a) $K$ at $x = 2.0\text{ m}$; (b) speed at $x = 6.0\text{ m}$.  
**Steps:**
1. Total energy: $E = U + K = 22 + 12 = 34\text{ J}$.
2. **(a)** At $x = 2.0\text{ m}$: $K = 34 - 10 = \mathbf{24\text{ J}}$.
3. **(b)** At $x = 6.0\text{ m}$: $K = 34 - 29 = 5.0\text{ J} \implies v = \sqrt{\frac{2(5.0)}{2.0}} = \mathbf{2.2\text{ m/s}}$.

---

### Q6.34 — Swinging Rod & Ball Tension at Bottom (`Chapter_6-7 p.55`, `Worked p.22`)
**Given:** $L = 8.0\text{ m}$, $m = 4.0\text{ kg}$, released from rest at $30^\circ$ above horizontal.  
**Find:** Tension in rod at the lowest point $D$.  
**Steps:**
1. Height above bottom $D$: $h = L + L\sin 30^\circ = 8.0 + 4.0 = 12.0\text{ m}$.
2. Energy conservation: $v_D^2 = 2gh = 2g(12.0)$.
3. Centripetal force at bottom: $T = mg + \frac{mv_D^2}{L} = mg\left(1 + \frac{24.0}{8.0}\right) = 4mg = 4(4.0)(9.81) = \mathbf{157\text{ N} \approx 160\text{ N}}$ (**A**).

---

### Q6.35 — Toy Car Leaving a Vertical Loop (`Chapter_6-7 p.56`)
**Given:** Frictionless track; car starts from rest at height $y_0 = 2R$ and enters a vertical loop of radius $R$.  
**Find:** Height $y$ where the car leaves the track.  
**Steps:**
1. Let $\phi$ be the angle from the top of the loop, so $y = R + R\cos\phi$.
2. Car loses contact when $N = 0$: $mg\cos\phi = \frac{mv^2}{R} \implies v^2 = gR\cos\phi$.
3. Energy conservation: $2mgR = mgR(1 + \cos\phi) + \frac{1}{2}m(gR\cos\phi) \implies 1 = \frac{3}{2}\cos\phi \implies \cos\phi = \frac{2}{3}$.
4. Height: $y = R\left(1 + \frac{2}{3}\right) = \mathbf{\frac{5}{3}R}$.

---

### Q6.36 — Equilibrium Points of Cubic $U(x)$ (`Chapter_6-7 p.57`, `Worked p.23`)
**Given:** $U(x) = 3x - x^3$ (SI units).  
**Find:** Positions where $F_x = 0$.  
**Steps:**
1. $F_x = -\frac{dU}{dx} = -(3 - 3x^2) = 0 \implies x^2 = 1 \implies x = \mathbf{\pm 1.00\text{ m}}$ (**C**).

---

### Q6.37 — Equilibrium Points of Polynomial $U(x)$ (`Chapter_6-7 p.58`, `Worked p.24`)
**Given:** $U(x) = 2x^3 - 15x^2 + 36x - 23$.  
**Find:** Positions where $F_x = 0$.  
**Steps:**
1. $F_x = -(6x^2 - 30x + 36) = -6(x - 2)(x - 3) = 0 \implies x = \mathbf{2.0\text{ m},\;3.0\text{ m}}$ (**C**).

---

### Q6.38 — Box Sliding on Rough Floor into a Spring (`Chapter_6-7 p.59`, `Worked p.25`)
**Given:** $m = 2.5\text{ kg}$, $v = 1.2\text{ m/s}$, compresses spring $x = 5.0\text{ cm} = 0.050\text{ m}$ to stop; friction does $W_f = -0.50\text{ J}$.  
**Find:** (a) Spring constant $k$; (b) $\mu_k$.  
**Steps:**
1. **(a)** $\frac{1}{2}kx^2 = \frac{1}{2}mv^2 + W_f = \frac{1}{2}(2.5)(1.44) - 0.50 = 1.30\text{ J} \implies k = \frac{2(1.30)}{(0.050)^2} = \mathbf{1040\text{ N/m}}$.
2. **(b)** $|W_f| = \mu_k mgx \implies \mu_k = \frac{0.50}{(2.5)(9.81)(0.050)} = \mathbf{0.41}$.

---

### Q6.39 — Spring + Frictionless Ramp (`Chapter_6-7 p.60`, `Worked p.26`)
**Given:** $m = 1.86\text{ kg}$ leaves spring at top of smooth ramp with $v_1 = 1.2\text{ m/s}$, reaches bottom at $v_2 = 1.9\text{ m/s}$.  
**Find:** Height $h$ of the ramp.  
**Steps:**
1. $\frac{1}{2}mv_1^2 + mgh = \frac{1}{2}mv_2^2 \implies h = \frac{v_2^2 - v_1^2}{2g} = \frac{3.61 - 1.44}{19.62} = \mathbf{0.11\text{ m}\;(11\text{ cm})}$ (**A**).

---

### Q6.40 — Stunt Car Side Wall Force in a Loop (`Chapter_6-7 p.61`, `Worked p.27`)
**Given:** $R = 9.9\text{ m}$, $m = 1800\text{ kg}$, car barely maintains contact at the top ($N_{\text{top}} = 0$).  
**Find:** Normal force at point A (side of loop, level with center).  
**Steps:**
1. At top: $v_{\text{top}}^2 = gR$.
2. Energy from top to side A ($\Delta y = R$): $v_A^2 = v_{\text{top}}^2 + 2gR = 3gR$.
3. Horizontal centripetal force at A: $N_A = \frac{mv_A^2}{R} = 3mg = 3(1800)(9.81) = \mathbf{5.3 \times 10^4\text{ N}}$.

---

### Q6.41 — Skier Down a $20^\circ$ Hill with Friction (`Chapter_6-7 p.62`, `Worked p.28`)
**Given:** $m = 50\text{ kg}$, starts from rest, slides $s = 200\text{ m}$ down a $20^\circ$ hill, reaches $v_f = 30\text{ m/s}$.  
**Find:** (a) Work done by friction; (b) average friction force.  
**Steps:**
1. **(a)** $W_f = \frac{1}{2}mv_f^2 - mgs\sin 20^\circ = \frac{1}{2}(50)(900) - (50)(9.81)(200)(0.3420) = 22{,}500 - 33{,}552 = \mathbf{-1.1 \times 10^4\text{ J}}$.
2. **(b)** $f = \frac{|W_f|}{s} = \frac{11{,}052}{200} = \mathbf{55.3\text{ N}}$.
