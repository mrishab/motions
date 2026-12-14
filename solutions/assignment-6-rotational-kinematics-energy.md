# Assignment 6 — Rotational Kinematics, Moment of Inertia & Rotational Energy

**Scope:** 4 Problems, 9 Questions.

---

## Problem 1 (Questions 1–3): Decelerating Motor Flywheel

### Shared Constraints
- Initial angular speed: $\omega_0 = 500\text{ rpm} = 500 \times \frac{2\pi}{60} = 52.3599\text{ rad/s}$.
- Power off for $t_1 = 31.0\text{ s}$; angular displacement $\Delta\theta_1 = 170\text{ rev} = 170(2\pi) = 1068.1415\text{ rad}$.
- Constant angular deceleration $\alpha$ due to bearing friction. (Mass $42.0\text{ kg}$ and diameter $76.0\text{ cm}$ are distractors.)

### Question 1 — Angular Speed When Power Returns
- **Question Type:** Constant Angular Acceleration Kinematics (SI unit: $\text{rad/s}$)
- **Formulas:** $\Delta\theta_1 = \frac{\omega_0 + \omega_1}{2}t_1 \implies \omega_1 = \frac{2\Delta\theta_1}{t_1} - \omega_0$
- **Solution:**
  $$\omega_1 = \frac{2(1068.1415)}{31.0} - 52.3599 = 68.9124 - 52.3599 = \mathbf{16.55\text{ rad/s}}$$

### Question 2 — Total Time to Stop (If Power Stayed Off)
- **Formulas:** $\alpha = \frac{\omega_1 - \omega_0}{t_1}$, $0 = \omega_0 + \alpha t_{\text{stop}} \implies t_{\text{stop}} = -\frac{\omega_0}{\alpha}$
- **Solution:**
  $$\alpha = \frac{16.5525 - 52.3599}{31.0} = -1.15508\text{ rad/s}^2$$
  $$t_{\text{stop}} = \frac{-52.3599}{-1.15508} = \mathbf{45.33\text{ s}}$$

### Question 3 — Total Revolutions Until Stop
- **Formulas:** $\Delta\theta_{\text{stop}} = \frac{\omega_0 + 0}{2}t_{\text{stop}}$ (then divide by $2\pi$ for revolutions)
- **Solution:**
  $$\Delta\theta_{\text{stop}} = \frac{52.3599}{2}(45.3302) = 1186.74\text{ rad} \implies N = \frac{1186.74}{2\pi} = \mathbf{188.88\text{ rev}}$$

---

## Problem 2 (Question 4): Centrifuge Radial Acceleration

### Question 4 — Required Radius of Centrifuge
- **Question Type:** Circular Kinematics ($a_r = \omega^2 r$)
- **Constraints:** $a_r = 2500g$, $\omega = 4900\text{ rev/min} = 4900 \times \frac{2\pi}{60} = 513.1268\text{ rad/s}$. (Bench space $0.127\text{ m}$ is context to test if the advertisement is physically possible: required diameter $2r = 0.186\text{ m} > 0.127\text{ m}$, so the ad is false.)
- **Formulas:** $r = \frac{a_r}{\omega^2}$
- **Solution ($g = 9.81\text{ m/s}^2$):**
  $$r = \frac{2500(9.81)}{(513.1268)^2} = \frac{24{,}525}{263{,}299.1} = \mathbf{0.0931\text{ m}}$$

---

## Problem 3 (Questions 5–6): Airplane Propeller Rotational Kinetic Energy

### Shared Constraints
- Model as a slender rod rotating about its center: $I = \frac{1}{12}mL^2$.
- $L = 1.88\text{ m}$, $m = 130\text{ kg}$, $\omega = 2900\text{ rpm} = 2900 \times \frac{2\pi}{60} = 303.6873\text{ rad/s}$.

### Question 5 — Rotational Kinetic Energy
- **Formulas:** $K = \frac{1}{2}I\omega^2 = \frac{1}{24}mL^2\omega^2$
- **Solution:**
  $$I = \frac{1}{12}(130)(1.88)^2 = 38.2893\text{ kg}\cdot\text{m}^2$$
  $$K = \frac{1}{2}(38.2893)(303.6873)^2 = \mathbf{1{,}765{,}635\text{ J}}$$

### Question 6 — New Angular Speed at 75% Mass (Same Size & KE)
- **Question Type:** Scaling Law for Rotational Kinetic Energy
- **Constraints:** $m_2 = 0.75\,m_1$, $L_2 = L_1$, $K_2 = K_1$; answer in **rpm**.
- **Formulas:** $m_1\omega_1^2 = m_2\omega_2^2 \implies \omega_2 = \frac{\omega_1}{\sqrt{0.75}}$
- **Solution:**
  $$\omega_2 = \frac{2900\text{ rpm}}{\sqrt{0.75}} = \mathbf{3{,}348.63\text{ rpm}}$$

---

## Problem 4 (Questions 7–9): Swinging Meter Stick Pivoted at One End

### Shared Constraints
- Uniform meter stick: $L = 1.00\text{ m}$, $m = 0.150\text{ kg}$, pivoted frictionlessly at one end ($I = \frac{1}{3}mL^2$).
- Released from rest in horizontal position; center of mass drops by $\Delta y_{\text{cm}} = -\frac{L}{2} = -0.500\text{ m}$ when vertical.

### Question 7 — Change in Gravitational Potential Energy
- **Formulas:** $\Delta U_g = mg\Delta y_{\text{cm}} = -mg\frac{L}{2}$
- **Solution ($g = 9.80\text{ m/s}^2$):**
  $$\Delta U_g = -(0.150)(9.80)(0.500) = \mathbf{-0.735\text{ J}} \quad (\text{with } g = 9.81: -0.7358\text{ J})$$

### Question 8 — Angular Speed at Vertical Position
- **Question Type:** Rotational Energy Conservation
- **Formulas:** $\Delta K_{\text{rot}} = -\Delta U_g \implies \frac{1}{2}\left(\frac{1}{3}mL^2\right)\omega^2 = mg\frac{L}{2} \implies \omega = \sqrt{\frac{3g}{L}}$
- **Solution ($g = 9.80\text{ m/s}^2$):**
  $$\omega = \sqrt{\frac{3(9.80)}{1.00}} = \sqrt{29.40} = \mathbf{5.42\text{ rad/s}}$$

### Question 9 — Linear Speed of the Opposite End
- **Formulas:** $v_{\text{tip}} = \omega L$
- **Solution:**
  $$v_{\text{tip}} = (5.422)(1.00) = \mathbf{5.42\text{ m/s}}$$
