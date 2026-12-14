# Chapters 4 & 5: Newton's Laws, Friction, Circular Dynamics & Drag

Extracted and deduplicated from `Chapter-4-5.pdf` (25 unique problems).

---

## 1. Force Vectors & Newton's 1st, 2nd, 3rd Laws

### Q4.1 — Extricating an SUV with Three Ropes (`Ch 4-5, p. 17`)
**Problem:** Three horizontal pulls on an SUV: $F_1 = 985\text{ N}$ at $31^\circ$ above $+x$, $F_2 = 788\text{ N}$ at $32^\circ$ left of $+y$, $F_3 = 411\text{ N}$ at $53^\circ$ below $-x$. Find (a) components of each pull and (b) resultant magnitude & direction.
**Steps:**
1. Resolve each force:
   - $\vec{F}_1 = (985\cos 31^\circ,\; 985\sin 31^\circ) = (844.3,\; 507.3)\text{ N}$.
   - $\vec{F}_2 = (-788\sin 32^\circ,\; 788\cos 32^\circ) = (-417.6,\; 668.3)\text{ N}$.
   - $\vec{F}_3 = (-411\cos 53^\circ,\; -411\sin 53^\circ) = (-247.3,\; -328.2)\text{ N}$.
2. Sum components: $R_x = 179.4\text{ N}$, $R_y = 847.3\text{ N}$.
3. Magnitude & angle: $R = \sqrt{179.4^2 + 847.3^2} = 866\text{ N}$; $\theta = \tan^{-1}(847.3/179.4) = 78.0^\circ$ above $+x$.
**Answer:** $866\text{ N}$ at $78.0^\circ$ CCW from $+x$.

### Q4.2 — Porsche vs. VW Beetle at Constant Speed (`Ch 4-5, p. 19`)
**Problem:** Porsche at constant $250\text{ km/h}$ passes VW Beetle at constant $75\text{ km/h}$ on a straight track. Which has greater net external force?
**Steps:**
1. Both move at constant velocity ($\vec{a} = 0$).
2. By Newton's 1st Law, $\Sigma\vec{F} = 0$ on both.
**Answer:** Neither — the net external force is zero on both cars.

### Q4.3 — 2D Forces & Displacement (`Ch 4-5, p. 22`)
**Problem:** $10\text{ kg}$ mass has $\vec{v}_0 = -\frac{5}{2}\hat{i} - 5\hat{j}\text{ m/s}$, subjected to $\vec{F}_1 = 40\hat{i} - 20\hat{j}\text{ N}$ and $\vec{F}_2 = 30\hat{i} + 10\hat{j}\text{ N}$ for $2\text{ s}$. How far has it moved (displacement magnitude)?
**Steps:**
1. Net force: $\Sigma\vec{F} = 70\hat{i} - 10\hat{j}\text{ N}$.
2. Acceleration: $\vec{a} = \Sigma\vec{F}/m = 7\hat{i} - 1\hat{j}\text{ m/s}^2$.
3. Displacement: $\Delta\vec{r} = \vec{v}_0 t + \frac{1}{2}\vec{a}t^2 = (-5\hat{i} - 10\hat{j}) + (14\hat{i} - 2\hat{j}) = 9\hat{i} - 12\hat{j}\text{ m}$.
4. Distance from start: $|\Delta\vec{r}| = \sqrt{9^2 + (-12)^2} = 15\text{ m}$.
**Answer:** $15\text{ m}$.

### Q4.4 — Two Ropes Carrying Newton's Painting (`Ch 4-5, p. 26`)
**Problem:** $1\text{ kg}$ painting moves at constant $\vec{v} = 2\hat{i} + 4\hat{j}\text{ m/s}$, held by $T_1$ at $60^\circ$ above $+x$ and $T_2$ at $30^\circ$ above $-x$. Find $T_1, T_2$.
**Steps:**
1. Constant velocity $\implies \vec{a} = 0$ (equilibrium!).
2. $\Sigma F_x = 0$: $T_1\cos 60^\circ - T_2\cos 30^\circ = 0 \implies T_1 = \sqrt{3}\,T_2$.
3. $\Sigma F_y = 0$: $T_1\sin 60^\circ + T_2\sin 30^\circ = mg = 9.81\text{ N}$.
4. Substitute: $(\sqrt{3}T_2)(\frac{\sqrt{3}}{2}) + T_2(\frac{1}{2}) = 2T_2 = 9.81 \implies T_2 = 4.91\text{ N}$, $T_1 = 8.50\text{ N}$.
**Answer:** $T_1 = 8.50\text{ N}$, $T_2 = 4.91\text{ N}$.

### Q4.5 — Rubber-Band $a$-vs-$F$ Graph (`Ch 4-5, pp. 46, 50`)
**Problem:** Graph of $a$ (multiples of $a_1$) vs. $F$ (rubber bands): Line 1 passes $(2, 5a_1)$, Line 2 passes $(4, 4a_1)$, Line 3 passes $(5, 2a_1)$. Given $m_2 = 36\text{ kg}$, find $m_1$ and $m_3$.
**Steps:**
1. Slope of $a$-vs-$F$ is $1/m$: $\text{slope}_2 = 4/4 = 1$, $\text{slope}_1 = 5/2 = 2.5$, $\text{slope}_3 = 2/5 = 0.4$.
2. $m_1 = m_2 (\text{slope}_2 / \text{slope}_1) = 36 / 2.5 = 14.4 \approx 14\text{ kg}$.
3. $m_3 = m_2 (\text{slope}_2 / \text{slope}_3) = 36 / 0.4 = 90\text{ kg}$.
**Answer:** $14\text{ kg}$ and $90\text{ kg}$ (**A**).

### Q4.6 — Opposing Horizontal Forces on Block (`Ch 4-5, p. 49`)
**Problem:** Frictionless block pushed $150\text{ N}$ right and $50\text{ N}$ left accelerates at $3.0\text{ m/s}^2$. Find (a) mass, (b) distance in $10\text{ s}$ (from rest), (c) speed at $10\text{ s}$.
**Steps:**
1. $F_{\text{net}} = 150 - 50 = 100\text{ N}$. (a) $m = 100 / 3.0 = 33.3 \approx 33\text{ kg}$.
2. (b) $x = \frac{1}{2}(3.0)(10)^2 = 150\text{ m}$. (c) $v = (3.0)(10) = 30\text{ m/s}$.
**Answer:** (a) $33\text{ kg}$; (b) $150\text{ m}$; (c) $30\text{ m/s}$.

### Q4.7 — Four Cardinal Forces (`Ch 4-5, p. 51`)
**Problem:** Four forces on $4.00\text{ kg}$: $300\text{ N}$ E, $700\text{ N}$ N, $500\text{ N}$ W, $600\text{ N}$ S.
**Steps:**
1. $F_x = 300 - 500 = -200\text{ N}$ (West); $F_y = 700 - 600 = +100\text{ N}$ (North).
2. $F_{\text{net}} = \sqrt{(-200)^2 + 100^2} = 223.6 \approx 224\text{ N}$ at $\tan^{-1}(100/200) = 26.6^\circ\text{ N of W}$.
   *(Note: The slide asks for acceleration but the multiple-choice options list **net force** in N! Dividing by $4.00\text{ kg}$ gives $a = 55.9\text{ m/s}^2$ at $26.6^\circ\text{ N of W}$; matching the slide's options gives **D**.)*
**Answer:** **D** ($224\text{ N}$ net force, or $a = 55.9\text{ m/s}^2$, at $26.6^\circ\text{ N of W}$).

### Q4.8 — Astronaut Pushing Off ISS (`Ch 4-5, p. 52`)
**Problem:** ISS mass $1.8\times 10^5\text{ kg}$. $70.0\text{ kg}$ astronaut pushes off wall and accelerates at $1.50\text{ m/s}^2$. Find ISS acceleration.
**Steps:**
1. Force on astronaut: $F = m_a a_a = (70.0)(1.50) = 105\text{ N}$.
2. By Newton's 3rd Law, equal opposite force acts on ISS: $a_{\text{ISS}} = \frac{105}{1.8\times 10^5} = 5.83\times 10^{-4}\text{ m/s}^2$.
**Answer:** $5.8 \times 10^{-4}\text{ m/s}^2$ (**A**).

### Q4.9 — Tow-Truck Towing Bus (`Ch 4-5, p. 53`)
**Problem:** Tow-truck alone has $a_{\max} = 3.0\text{ m/s}^2$. What is $a_{\max}$ when towing a bus of mass $2m$?
**Steps:**
1. Same max driving force $F_{\max} = m(3.0)$. Total mass $= m + 2m = 3m$.
2. $a' = \frac{F_{\max}}{3m} = \frac{3.0}{3} = 1.0\text{ m/s}^2$.
**Answer:** $1.0\text{ m/s}^2$ (**D**).

### Q4.10 — Bullet Reversing Block Velocity (`Ch 4-5, p. 54`)
**Problem:** $1.50\text{ g}$ bullet passes through $28.0\text{ kg}$ block in $11.4\text{ ms}$, reversing block velocity from $+1.75\text{ m/s}$ to $-1.20\text{ m/s}$. Find force on block.
**Steps:**
1. Acceleration of block: $a = \frac{-1.20 - 1.75}{11.4\times 10^{-3}} = -258.77\text{ m/s}^2$.
2. $|F| = M|a| = (28.0)(258.77) = 7246\text{ N}$.
**Answer:** $7.25 \times 10^3\text{ N}$.

### Q4.11 — Rocket Liftoff Thrust (`Ch 4-5, p. 55`)
**Problem:** $10{,}000\text{ kg}$ rocket accelerates upward at $2.00\text{ m/s}^2$. Find thrust.
**Steps:**
1. $\Sigma F_y = T - mg = ma \implies T = m(g + a) = 10{,}000(9.81 + 2.00) = 118{,}100\text{ N}$.
**Answer:** $118{,}000\text{ N}$ (**C**).

### Q4.12 — Two Forces on $55\text{ kg}$ Object (`Ch 4-5, p. 56`)
**Problem:** $F_1 = 65\text{ N}$ at $59^\circ$ CW from $+x$; $F_2 = 35\text{ N}$ at $32^\circ$ CW from $+y$. Find $|\vec{a}|$.
**Steps:**
1. $\vec{F}_1 = (65\cos 59^\circ, -65\sin 59^\circ) = (33.48, -55.72)\text{ N}$.
2. $\vec{F}_2 = (35\sin 32^\circ, 35\cos 32^\circ) = (18.55, 29.68)\text{ N}$.
3. $\Sigma\vec{F} = (52.03, -26.04)\text{ N} \implies |\Sigma\vec{F}| = 58.18\text{ N} \implies a = 58.18/55 = 1.06 \approx 1.1\text{ m/s}^2$.
**Answer:** $1.1\text{ m/s}^2$ (**A**).

### Q4.13 — Net Force from $a_x(t)$ Graph (`Ch 4-5, p. 58`)
**Problem:** $m = 2.4\text{ kg}$. Graph shows $a_x(0)=5\text{ m/s}^2$, max magnitude $a_x(3.0\text{ ms}) = -20\text{ m/s}^2$, $a_x(4.0\text{ ms}) = -10\text{ m/s}^2$.
**Steps:**
1. Apply $F_x(t) = m a_x(t)$.
2. (a) Max $|a_x| = 20\text{ m/s}^2$ at $t=3.0\text{ ms} \implies |F_x|_{\max} = (2.4)(20) = 48\text{ N}$.
3. (b) At $t=0$: $F_x = (2.4)(5) = 12\text{ N}$; at $t=4.0\text{ ms}$: $F_x = (2.4)(-10) = -24\text{ N}$.
**Answer:** (a) $t=3.0\text{ ms},\; 48\text{ N}$; (b) $12\text{ N},\; -24\text{ N}$.

---

## 2. Friction & Apparent Weight

### Q4.14 — Box of Bananas Static vs. Kinetic Friction (`Ch 4-5, pp. 27–29`)
**Problem:** $40.0\text{ N}$ box on horizontal floor, $\mu_s = 0.40$, $\mu_k = 0.20$. Find friction (a) at rest, no push; (b) $6.0\text{ N}$ push; (c) min push to start; (d) min push for constant velocity; (e) $18.0\text{ N}$ push (friction & $a$).
**Steps:**
1. $N = W = 40.0\text{ N}$, $f_{s,\max} = 0.40(40) = 16.0\text{ N}$, $f_k = 0.20(40) = 8.0\text{ N}$, $m = 40.0/9.81 = 4.08\text{ kg}$.
2. (a) $0\text{ N}$. (b) $6.0 < 16.0 \implies$ stays at rest, $f_s = 6.0\text{ N}$. (c) $16.0\text{ N}$. (d) $8.0\text{ N}$.
3. (e) $18.0 > 16.0 \implies$ slides! $f_k = 8.0\text{ N}$; $a = (18.0 - 8.0)/4.08 = 2.45\text{ m/s}^2$.
**Answer:** (a) $0$; (b) $6.0\text{ N}$; (c) $16.0\text{ N}$; (d) $8.0\text{ N}$; (e) $f_k = 8.0\text{ N},\; a = 2.45\text{ m/s}^2$.

### Q4.15 — Student on Bathroom Scale in Elevator (`Ch 4-5, p. 34`)
**Problem:** $550\text{ N}$ student in elevator (combined mass $M=850\text{ kg}$). Find $a$ when scale reads (a) $450\text{ N}$, (b) $670\text{ N}$, (c) $0\text{ N}$ (worry?), (d) cable tension in (a) and (c).
**Steps:**
1. Student mass $m = 550/9.81 = 56.07\text{ kg}$. Equation: $n - mg = ma \implies a = (n - W)/m$.
2. (a) $a = (450 - 550)/56.07 = -1.78\text{ m/s}^2$ (downward).
3. (b) $a = (670 - 550)/56.07 = +2.14\text{ m/s}^2$ (upward).
4. (c) $n = 0 \implies a = -g = -9.81\text{ m/s}^2$ (free fall — yes, worry! Cable snapped).
5. (d) System $T = M(g + a)$: in (a) $T = 850(9.81 - 1.78) = 6820\text{ N}$; in (c) $T = 0\text{ N}$.
**Answer:** (a) $1.78\text{ m/s}^2$ down; (b) $2.14\text{ m/s}^2$ up; (c) Free fall; (d) $6820\text{ N}$ and $0\text{ N}$.

### Q4.16 — Elevator Scale Reading $400\text{ N}$ (`Ch 4-5, p. 57`)
**Problem:** $60.0\text{ kg}$ person, scale reads $400\text{ N}$. Find $a$.
**Steps:**
1. $a = (n - mg)/m = (400 - 60\times 9.80)/60 = -3.13\text{ m/s}^2$ (downward).
**Answer:** $3.13\text{ m/s}^2$ downward (**A**).

### Q4.17 — Box Riding in Accelerating Wagon (`Ch 4-5, p. 61`)
**Problem:** $150\text{ N}$ box in wagon accelerating at $3.00\text{ m/s}^2$, no slipping ($\mu_s=0.60, \mu_k=0.40$). Find friction force.
**Steps:**
1. Static friction causes the acceleration: $f_s = ma = (150/9.81)(3.00) = 45.9\text{ N}$.
2. Check $f_s \le f_{s,\max} = 0.60(150) = 90\text{ N}$ (valid!).
**Answer:** $45.9\text{ N}$ (**D**).

### Q4.18 — Optimal Pulling Angle for Max Acceleration (`Ch 4-5, p. 62`)
**Problem:** Pulling $100\text{ kg}$ crate across floor with $\mu_k = 0.400$. Angle $\theta$ above horizontal for max acceleration?
**Steps:**
1. $N = mg - F\sin\theta$, so $ma = F\cos\theta - \mu_k(mg - F\sin\theta) = F(\cos\theta + \mu_k\sin\theta) - \mu_k mg$.
2. Maximize $g(\theta) = \cos\theta + \mu_k\sin\theta$: $g'(\theta) = -\sin\theta + \mu_k\cos\theta = 0 \implies \tan\theta = \mu_k = 0.400$.
3. $\theta = \tan^{-1}(0.400) = 21.8^\circ$.
**Answer:** $21.8^\circ$ (**A**).

---

## 3. Multi-Object Systems & Inclines

### Q4.19 — Three Boxes in Contact (`Ch 4-5, p. 43`)
**Problem:** $5.0, 3.0, 2.0\text{ kg}$ boxes on smooth floor; $50\text{ N}$ pushes $5.0\text{ kg}$ box. Find (a) FBDs, (b) force of $3.0\text{ kg}$ on $5.0\text{ kg}$, (c) force of $3.0\text{ kg}$ on $2.0\text{ kg}$.
**Steps:**
1. System acceleration: $a = 50 / (5 + 3 + 2) = 5.0\text{ m/s}^2$.
2. (c) $2.0\text{ kg}$ box alone: $F_{3\to 2} = m_3 a = (2.0)(5.0) = 10\text{ N}$.
3. (b) $3.0+2.0\text{ kg}$ subsystem: $F_{5\to 3} = (3.0 + 2.0)(5.0) = 25\text{ N}$; by N3L $F_{3\to 5} = 25\text{ N}$.
**Answer:** (b) $25\text{ N}$; (c) $10\text{ N}$.

### Q4.20 — Three-Mass Pulley with Measured Tension (`Ch 4-5, p. 44`)
**Problem:** Left side: mass $M$ on wire $A$. Right side: $15.0\text{ kg}$ above $10.0\text{ kg}$, wire between them has $T_2 = 133\text{ N}$. Find (a) tension $T_A$, (b) mass $M$.
**Steps:**
1. FBD on $10.0\text{ kg}$ (taking $+y$ up): $T_2 - m_1 g = m_1 a \implies a = (133 - 98.1)/10.0 = +3.49\text{ m/s}^2$ (right side accelerates UP, so $M$ accelerates DOWN!).
2. (a) FBD on $(15+10)=25\text{ kg}$ right subsystem: $T_A - 25g = 25a \implies T_A = 25(9.81 + 3.49) = 332.5\text{ N}$ ($333\text{ N}$).
3. (b) FBD on $M$ accelerating downward at $3.49\text{ m/s}^2$: $Mg - T_A = Ma \implies M = \frac{T_A}{g - a} = \frac{332.5}{9.81 - 3.49} = 52.6\text{ kg}$.
**Answer:** (a) $333\text{ N}$; (b) $52.6\text{ kg}$.

### Q4.21 — Two Blocks on $30^\circ$ Incline + Hanging $9.0\text{ kg}$ (`Ch 4-5, p. 45`)
**Problem:** $6.0\text{ kg}$ and $4.0\text{ kg}$ on smooth $30^\circ$ incline connected to hanging $9.0\text{ kg}$. Find tension between $6.0\text{ kg}$ and $4.0\text{ kg}$.
**Steps:**
1. System acceleration: $a = \frac{9.0g - (6.0+4.0)g\sin 30^\circ}{6+4+9} = \frac{4.0(9.81)}{19} = 2.065\text{ m/s}^2$.
2. FBD on bottom $6.0\text{ kg}$ block: $T - 6.0g\sin 30^\circ = 6.0a \implies T = 6.0(9.81\times 0.5 + 2.065) = 41.8\text{ N}$.
**Answer:** $42\text{ N}$.

### Q4.22 — Atwood Machine Falling $1.0\text{ m}$ in $0.90\text{ s}$ (`Ch 4-5, p. 59`)
**Problem:** $100\text{ kg}$ block falls $1.0\text{ m}$ from rest in $0.90\text{ s}$. Find other mass $m$.
**Steps:**
1. Kinematics: $a = \frac{2y}{t^2} = \frac{2.0}{0.81} = 2.469\text{ m/s}^2$.
2. Atwood formula: $a = \frac{100 - m}{100 + m}g \implies m = 100\frac{g - a}{g + a} = 100\frac{9.81 - 2.469}{9.81 + 2.469} = 59.8\text{ kg}$.
**Answer:** $60\text{ kg}$ (**A**).

### Q4.23 — Child on Frictionless $15^\circ$ Slope (`Ch 4-5, p. 60`)
**Problem:** Starts from rest on $15^\circ$ frictionless slope, takes $15.2\text{ s}$. Find slope length.
**Steps:**
1. $a = g\sin 15^\circ = 9.81(0.2588) = 2.539\text{ m/s}^2$.
2. $L = \frac{1}{2}at^2 = 0.5(2.539)(15.2)^2 = 293\text{ m}$.
**Answer:** $293\text{ m}$ (**A**).

### Q4.24 — Stacked Blocks with Wall Rope & Pulley (`Ch 4-5, p. 63`)
**Problem:** $12.0\text{ kg}$ tied to left wall sits atop $9.0\text{ kg}$ on smooth table ($\mu_k = 0.30$ between blocks). $9.0\text{ kg}$ connected over pulley to hanging $5.0\text{ kg}$. Find acceleration.
**Steps:**
1. Friction on $9.0\text{ kg}$ from stationary $12.0\text{ kg}$ above: $f_k = \mu_k m_{12} g = 0.30(12.0)(9.81) = 35.32\text{ N}$.
2. Moving system ($9.0 + 5.0 = 14.0\text{ kg}$): $a = \frac{5.0g - f_k}{9.0 + 5.0} = \frac{49.05 - 35.32}{14.0} = 0.98\text{ m/s}^2 \approx 1.0\text{ m/s}^2$.
**Answer:** $1.0\text{ m/s}^2$ (**A**).

### Q4.25 — Block Pressed Against Rough Vertical Wall (`Ch 4-5, p. 64`)
**Problem:** $m_A = 5.0\text{ kg}$ pressed against rough wall ($\mu_s=0.40, \mu_k=0.30$) by horizontal $P = 80\text{ N}$, tied over pulley to $m_X$. Find $m_X$ so $A$ accelerates upward at $1.6\text{ m/s}^2$.
**Steps:**
1. Normal force $N = P = 80\text{ N}$. Since $A$ moves upward, kinetic friction acts downward: $f_k = 0.30(80) = 24\text{ N}$.
2. Block $A$: $T = m_A(g + a) + f_k = 5.0(9.81 + 1.6) + 24 = 81.05\text{ N}$.
3. Block $X$ (accelerates downward at $1.6\text{ m/s}^2$): $m_X(g - a) = T \implies m_X = \frac{81.05}{9.81 - 1.6} = 9.87\text{ kg}$.
**Answer:** $9.9\text{ kg}$ (**A**).

---

## 4. Circular Dynamics & Drag Force

### Q4.26 — Vertical Loop Apparent Weight & Black Hole Orbit (`Ch 4-5, pp. 36–39`)
**Problem:** (a) Normal force at 4 positions of vertical circular track; (b) Dwarf star ($1.5M_\odot$) orbiting black hole at $r = 2.5 d_{EM}$ with $T = 0.5\text{ h}$.
**Steps:**
1. (a) Bottom: $N = mg + \frac{mv^2}{R}$; Top: $N = \frac{mv^2}{R} - mg$; Left/Right sides: $N = \frac{mv^2}{R}$ (horizontal).
2. (b) $r = 2.5(3.844\times 10^8) = 9.61\times 10^8\text{ m}$, $T = 1800\text{ s}$, $m = 1.5(1.989\times 10^{30})\text{ kg} \implies F_c = \frac{4\pi^2 m r}{T^2} \approx 3.5\times 10^{34}\text{ N}$.

### Q4.27 — Sphere on Two Rotating Wires (`Ch 4-5, pp. 47, 65`)
**Problem:** $3.3\text{ kg}$ sphere tied to two wires ($1.0\text{ m}$ apart on vertical pole) revolving horizontally; upper wire is $60^\circ$ below horizontal, lower wire is $60^\circ$ from vertical (so $30^\circ$ below horizontal). Equal tension $T$ in both. Find $T$.
**Steps:**
1. Vertical equilibrium ($\Sigma F_y = 0$): $T\sin 60^\circ + T\cos 60^\circ = mg$ *(check angles: upper wire makes $60^\circ$ with horizontal $\implies$ vertical component $+T\sin 60^\circ$; lower wire makes $60^\circ$ with vertical pole $\implies$ vertical component $+T\cos 60^\circ$)*.
2. $T(\sin 60^\circ + \cos 60^\circ) = 3.3(9.81) \implies T(1.366) = 32.37 \implies T = 23.7\text{ N}$.
**Answer:** $24\text{ N}$ (**A**).

### Q4.28 — Terminal Speed with Linear + Quadratic Drag (`Ch 4-5, p. 42`)
**Problem:** $80.0\text{ kg}$ falling object with $F_{\text{drag}} = 12.0v + 4.00v^2$. Find terminal speed $v_t$.
**Steps:**
1. At terminal speed, $F_{\text{drag}} = mg = (80.0)(9.81) = 784.8\text{ N}$.
2. Solve quadratic: $4.00v_t^2 + 12.0v_t - 784.8 = 0 \implies v_t^2 + 3v_t - 196.2 = 0$.
3. Positive root: $v_t = \frac{-3 + \sqrt{9 + 784.8}}{2} = 12.6\text{ m/s}$.
**Answer:** $12.6\text{ m/s}$.

### Q4.29 — Linear Drag Force Below Terminal Speed (`Ch 4-5, p. 66`)
**Problem:** $20.0\text{ kg}$ object with $F_{\text{drag}} = bv$ has $v_t = 80.0\text{ m/s}$. Find $F_{\text{drag}}$ at $v = 30.0\text{ m/s}$.
**Steps:**
1. At terminal speed: $b v_t = mg \implies F_{\text{drag}}(v) = mg \frac{v}{v_t}$.
2. $F_{\text{drag}} = (20.0)(9.80)\left(\frac{30.0}{80.0}\right) = 73.5\text{ N}$.
**Answer:** $73.5\text{ N}$ (**D**).

### Q4.30 — Two Tugboats Pulling Ship at Constant Velocity (`Ch 4-5, p. 67`)
**Problem:** Two lines each $T = 200{,}000\text{ N}$ at $\pm 28.0^\circ$ to motion direction; constant velocity. Find water drag force.
**Steps:**
1. Constant velocity $\implies F_{\text{drag}} = 2T\cos 28.0^\circ = 2(200{,}000)(0.88295) = 3.53 \times 10^5\text{ N}$.
**Answer:** $3.53 \times 10^5\text{ N}$.
