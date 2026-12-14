# Assignment 3-A — Newton's Laws, Friction & Circular Motion (Conceptual)

**Scope:** 13 Multiple-Choice Questions.

---

### Question 1 — Tractor-Trailer Action-Reaction Pair
- **Concept:** Newton's Third Law of Motion
- **Constraints:** $m_{\text{trailer}} = 4m_{\text{tractor}}$; system accelerates forward.
- **Rule:** Action-reaction forces between two interacting bodies are always equal in magnitude and opposite in direction, regardless of mass or acceleration: $|\vec{F}_{\text{trailer on tractor}}| = |\vec{F}_{\text{tractor on trailer}}|$.
- **Answer:** **equal to the force of the tractor on the trailer.**

### Question 2 — Slope of Weight vs. Mass Graph
- **Concept:** Weight–Mass Proportionality ($W = mg$)
- **Rule:** Plotting Weight ($W$, y-axis) against Mass ($m$, x-axis) yields a straight line through the origin with slope $\frac{\Delta W}{\Delta m} = g$.
- **Answer:** **acceleration due to gravity**

### Question 3 — Block Pushed Against a Vertical Wall
- **Concept:** Static vs. Kinetic Friction Threshold
- **Constraints:** $m = 6.0\text{ kg}$ initially at rest; $F = 100\text{ N}$ directed up-right at $60^\circ$ above horizontal into a vertical wall; $\mu_k = 0.30$, $\mu_s = 0.50$; evaluate after $t = 1\text{ s}$.
- **Solution:**
  1. Horizontal equilibrium gives the wall's normal force:
     $$N = F\cos(60^\circ) = 100(0.5) = 50.0\text{ N}$$
  2. Maximum static friction:
     $$f_{s,\max} = \mu_s N = (0.50)(50.0) = 25.0\text{ N}$$
  3. Vertical driving forces (without friction):
     $$F_y - W = 100\sin(60^\circ) - (6.0)(9.8) = 86.60 - 58.80 = +27.80\text{ N (upward)}$$
  4. Since $27.80\text{ N} > f_{s,\max} = 25.0\text{ N}$, static friction cannot hold the block. It accelerates **upward**, so **kinetic friction** acts opposite to motion (**downward**).
- **Answer:** **Kinetic friction acts downward on the block.**

### Question 4 — Tension Between Two Connected Horizontal Blocks
- **Concept:** Coupled Multi-Body Dynamics
- **Constraints:** $m_1 = 1\text{ kg}$ (rear) tied to $m_2 = 2\text{ kg}$ (front) pulled right by $F$ on a frictionless horizontal surface.
- **Solution:**
  1. System acceleration: $a = \frac{F}{m_1 + m_2} = \frac{F}{3\text{ kg}}$.
  2. Isolate rear block ($1\text{ kg}$): $T = m_1 a = (1)\left(\frac{F}{3}\right) = \frac{1}{3}F$.
- **Answer:** **$1/3\ F$**

### Question 5 — Pushing a Lawn Mower at Constant Speed
- **Concept:** 2D Equilibrium with Angled Push Force
- **Constraints:** Constant horizontal speed ($\sum F_x = 0, \sum F_y = 0$); push force $P$ points downward and forward at angle $\theta$ below horizontal.
- **Solution:**
  - Horizontal: $P\cos\theta = f$. Since $0 < \cos\theta < 1$, $P > f$.
  - Vertical: $N = W + P\sin\theta$. Since $P\sin\theta > 0$, $N > W$.
- **Answer:** **$P > f$ and $N > W$**

### Question 6 — Weight Suspended from Symmetric V-Shaped String
- **Concept:** Static Equilibrium & Vector Components
- **Constraints:** Weight $W$ hangs from center of massless string; both sides make angle $\theta$ with the vertical.
- **Solution:**
  $$\sum F_y = 0 \implies 2T\cos\theta - W = 0 \implies T = \frac{W}{2\cos(\theta)}$$
- **Answer:** **$\dfrac{W}{2\cos(\theta)}$**

### Question 7 — Net Force on a Projectile in Flight
- **Concept:** Free-Body Diagram of Projectile Motion
- **Constraints:** Air friction negligible; point $P$ is on the ascending branch.
- **Rule:** Once released, the only force acting on the ball is gravity ($m\vec{g}$), pointing straight downward at every point along the trajectory.
- **Answer:** **Straight downward arrow ($\downarrow$)**

### Question 8 — Comparing Atwood Machine Accelerations
- **Concept:** Atwood Machine Dynamics
- **Formula:** $a = \frac{|m_1 - m_2|}{m_1 + m_2}g$
- **Comparison:**
  - $4\text{ kg}$ & $3\text{ kg}$: $a = \frac{1}{7}g \approx 0.143g$
  - $10\text{ kg}$ & $6\text{ kg}$: $a = \frac{4}{16}g = 0.250g$
  - $2\text{ kg}$ & $1\text{ kg}$: $a = \frac{1}{3}g \approx \mathbf{0.333g}$ (largest)
  - $8\text{ kg}$ & $5\text{ kg}$: $a = \frac{3}{13}g \approx 0.231g$
- **Answer:** **The 2 kg and 1 kg pulley diagram**

### Question 9 — Horizontal Circular Motion Tension
- **Concept:** Uniform Circular Motion
- **Constraints:** Mass $m$, horizontal circle of radius $R$, constant speed, period $T$.
- **Solution:**
  $$v = \frac{2\pi R}{T} \implies T_{\text{string}} = \frac{mv^2}{R} = m\frac{4\pi^2 R^2}{R T^2} = \frac{4\pi^2 R}{T^2}m$$
- **Answer:** **$\dfrac{4\pi^2 R}{T^2}m$**

### Question 10 — Spring Balance Readings in an Upward-Moving Elevator
- **Concept:** Apparent Weight ($R = m(g + a_y)$)
- **Constraints:** Elevator moves upward; speeding up ($a_y > 0 \to R_U$), constant speed ($a_y = 0 \to R_C = mg$), slowing down ($a_y < 0 \to R_D$). Multi-select question.
- **Solution:**
  - Speeding up: $R_U = m(g + |a|) > mg = R_C \implies R_U > R_C$.
  - Slowing down: $R_D = m(g - |a|) < mg = R_C \implies R_D < R_C$.
- **Answer:** **$R_D < R_C$** and **$R_U > R_C$**

### Question 11 — Weightlessness on Hilly Terrain
- **Concept:** Vertical Circular Motion (Hill Crest)
- **Constraints:** Speed $v$, radius of curvature $R$; weightless means normal force $N = 0$.
- **Solution:** At the top of a hill, centripetal acceleration points downward:
  $$mg - N = \frac{mv^2}{R} \implies N = m\left(g - \frac{v^2}{R}\right)$$
  Setting $N = 0$ gives $v = \sqrt{gR}$. (At the bottom of a hill, $N = mg + mv^2/R > mg$, so the driver feels heavier.)
- **Answer:** **at the top of a hill when $v = \sqrt{gR}$**

### Question 12 — Skydiver at Terminal Velocity (Before vs. After Parachute)
- **Concept:** Dynamic Equilibrium at Terminal Velocity
- **Rule:** At *any* terminal velocity, $a = 0$, so $\sum F_y = 0 \implies F_{\text{upward}} = mg$. Because the skydiver's weight $mg$ is unchanged, the upward drag force is identical in both steady-state regimes.
- **Answer:** **The upward force in both cases must be the same.**

### Question 13 — Acceleration from a Linear Force–Time Graph
- **Concept:** Newton's 2nd Law ($a(t) = F(t)/m$)
- **Constraints:** $m = 3\text{ kg}$, frictionless horizontal surface; $F(t)$ increases linearly with non-zero positive slope ($F = 2t$).
- **Rule:** Since $F(t)$ changes with time (slope $\ne 0$), $a(t) = F(t)/m$ also increases with time and is **not** constant.
- **Answer:** **No, because the slope of force vs time is not zero**
