# Physics 111 Laboratory Manual — Rules, Error Analysis & Experiment Mapping

Source: *Physics 111 Laboratory Manual (Fall 2026 / Winter 2027), University of the Fraser Valley*.

---

## 1. Lab Report Policies & Formatting Rules

1. **Passing Requirement:** Complete 8 of 9 scheduled experiments (20 marks each) + Lab Exam (usually based on Exp. #9, $\ge 50$ marks). Average lab mark must be $\ge 50\%$ to pass the entire course.
2. **Pre-Lab Requirement:** Heading, Objective, Theory (including derivations and FBDs), and Apparatus/Procedure reference must be written **before** entering the lab.
3. **Report Sections & Marks (Total = 20):**
   - **Heading & Objective (1 mark):** Exp. number/title, names, date; 1–2 complete sentences restating the objective.
   - **Theory + Apparatus & Procedure (4 marks):** Brief explanation, assumptions, key equations/derivations, diagrams/FBDs; cite manual page numbers for procedure.
   - **Results (12 marks):** Data tables (in ink, units, MPEs in column headings, extra digits in brackets e.g. `1.2(3)`, single-line strikethrough for mistakes—no white-out), Error Analysis table, Procedural Ambiguities, Sample Calculations (extra sigfigs), Graphs ($\ge 8$–$10$ data points, error bars, scales in multiples of 1, 2, 5, or 10—never 3), Error Propagation.
   - **Summary (3 marks):** Standalone answer to Objective, final numerical results with MPEs (matched decimal places), comparison with accepted values (overlap test), answers to lab questions, discussion of systematic errors/mistakes.

---

## 2. Significant Figures & Error Analysis Rules

### Significant Figures (When No Error Propagation Is Done)
- Trailing zeros without a decimal point are ambiguous—use scientific notation (e.g., $4.50\times 10^2\text{ s}$ has 3 sigfigs).
- **Addition/Subtraction:** Round result to the **least precise decimal place** (after adding/subtracting full numbers).
- **Multiplication/Division:** Round result to the **lowest number of significant figures** among inputs.
- **Once Error Propagation Begins:**
  1. Keep 3–4 sigfigs for intermediate MPEs.
  2. Round final MPE ($\delta x$) to **1 sigfig** (or 2 if instructor permits).
  3. Round the final measured/calculated value to the **same decimal place** as the rounded MPE (e.g., $30.7 \pm 0.4\text{ m}$).

### Error Classification & Most Probable Error (MPE, $\delta x$)
1. **Instrumentation Error (Systematic):**
   - Analog scales (metersticks, rulers, tape measures, astrolabes, spring balances, thermometers): $\pm \frac{1}{2}$ smallest scale division.
   - Digital/timing devices (stopwatches, $0.1\text{ g}$ mass balances, photogates, thermocouples): $\pm 1$ smallest scale division (or $\pm 1.5\%$ if unspecified).
2. **Observational Error (Systematic):** Parallax, reaction time, alignment estimation. Sum all distinct observational components.
3. **Total Systematic Error** $= \text{Instrumentation Error} + \text{Observational Error}$.
4. **Random Error (Standard Error of the Mean, SEM):**
   $$S_x = \sqrt{\frac{1}{N-1}\sum_{i=1}^N (x_i - \bar{x})^2}, \qquad S_{\bar{x}} = \frac{S_x}{\sqrt{N}}$$
5. **MPE Rule (UFV Physics 111):**
   $$\delta x = \max(\text{Total Systematic Error},\ S_{\bar{x}})$$
6. **Comparing Results:** Two values $x \pm \delta x$ and $y \pm \delta y$ **agree within experimental error** if their uncertainty intervals overlap. Also:
   $$\%\text{ Discrepancy} = \frac{\text{Theoretical} - \text{Experimental}}{\text{Theoretical}} \times 100\%$$

---

## 3. Error Propagation Formulas

### A. Equation (Quadrature / Polynomial) Method (Preferred for single-term polynomials)
For $Y = K \cdot X_1^a X_2^b X_3^c \cdots$:
$$\delta Y = Y \sqrt{\left(\frac{a\,\delta X_1}{X_1}\right)^2 + \left(\frac{b\,\delta X_2}{X_2}\right)^2 + \left(\frac{c\,\delta X_3}{X_3}\right)^2 + \cdots}$$

### B. Brute Force Method (Required for trig, roots with sums, or complex functions)
1. Compute nominal $y$.
2. Compute $y_{\max}$ by adjusting each input within $x \pm \delta x$ to maximize $y$ (remember: $\sin\phi$ peaks at $90^\circ$, $\cos\phi$ peaks at $0^\circ$).
3. $\delta y = y_{\max} - y$ (or $\frac{y_{\max} - y_{\min}}{2}$).

### C. Basic Operations (Upper-Bound Rules)
- Addition/Subtraction: $(A \pm \delta A) \pm (B \pm \delta B) = (A \pm B) \pm (\delta A + \delta B)$
- Constant scaling: $k(A \pm \delta A) = kA \pm k\delta A$

### D. Graphical Uncertainty (Linear & Log-Log Graphs)
- Linear best fit: $Y = mX + b$, slope $m = \frac{y_2 - y_1}{x_2 - x_1}$ using **two far-apart interpolated points on the line** (never raw data points).
- Limiting-line uncertainties:
  $$\delta m = \frac{m_{\max} - m_{\min}}{2}, \qquad \delta b = \frac{b_{\max} - b_{\min}}{2}$$
- Power law $z = k w^n \implies \ln z = n\ln w + \ln k$:
  - $n = m$, $k = e^b$, $\delta n = \delta m$, $\delta k = k\,\delta b$
  - Logarithmic error bar: $\delta[\ln(x \pm \delta x)] = \frac{\delta x}{x}$

---

## 4. Complete Experiment-to-Course Syllabus Map

| Exp # | Title | Core Physics Equations & Methods | Key Lab Constraints / Assumptions | Linked Assignments |
|---|---|---|---|---|
| **#1** | Introduction to Measurement, Error Analysis & Propagation | $s = \frac{1}{2}gt^2$, $t = \sqrt{\frac{2s}{g}}$; MPE table; Quadrature & Brute Force error propagation | Accepted $g = 9.81 \pm 0.01\text{ m/s}^2$; steel & ping-pong ball drop | A1 (Units/Scaling), A2 (Free Fall) |
| **#2** | Projectile Motion | $v_0 = \sqrt{2g\Delta h}$ (fired vertically); Trajectory $y = x\tan\theta - \frac{gx^2}{2v_0^2\cos^2\theta}$; Range $X = \frac{v_0^2\sin(2\theta)}{g}$ | Launch & impact at same table height; $\Delta h < 1\text{ m}$; 3 distinct angles in $[20^\circ, 70^\circ]$ not symmetric around $45^\circ$; brute force error | A2 (P5–P7), A3-A (Q7) |
| **#3** | Acceleration Due to Gravity | **Proc. A (Pendulum):** $T = 2\pi\sqrt{L/g} \implies g = \frac{4\pi^2 L}{T^2}$<br>**Proc. B (Photogate):** $g = \frac{(\sqrt{2s_2}-\sqrt{2s_1})^2}{T^2}$ | Small amplitude; time 10 swings ($\delta T = \delta t/10$); $s_1 < 0.20\text{ m}$ to protect photocell; falls from rest | A2 (P2–P3) |
| **#4** | Logarithmic Graphical Analysis | Power law $z = kw^n \implies \ln z = n\ln w + \ln k$<br>**Proc. A:** Cart on $20^\circ$ incline ($d = kt^n$, $n\approx 2$, $60\text{ Hz}$ ticker timer $\implies 6\text{ spaces} = 0.10\text{ s}$)<br>**Proc. B:** Bending bar ($B = kE^n$, $n\approx 3$) | $\ge 8$–$10$ points; SI units; French curve for curved plot, linear trendline for $\ln$–$\ln$; includes Mount Waddington ($4019\text{ m}$) extrapolation | A2 (P4), A3-B (P3) |
| **#5** | Graphical Analysis with Uncertainty | Adds error bars $\delta(\ln x) = \delta x/x$, max/min limiting lines ($\delta n = \delta m$, $\delta k = k\,\delta b$)<br>**Proc. A:** Simple pendulum ($T = kL^{1/2}$)<br>**Proc. B:** Vibrating spring ($f = kM^{-1/2}$) | Small oscillations; 10 cycles timed; $\ge 8$ points; multiple trials at one point for random error | A3-A (Q2, Q13), A4-A (Springs) |
| **#6** | Conservation of Energy | $k = \frac{4\pi^2 m}{T^2}$ (effective two-spring constant); $v = L/\Delta t$; $K = \frac{1}{2}mv^2$; $U = \frac{1}{2}kx^2$; $E = K + U$ | Frictionless airtrack; constant release $x_{\max} = 0.30\text{ m}$; $v = L/\Delta t$ assumes constant speed over glider length $L$; $\delta x = \delta x_p + \delta x_e$ | A4-A (P3–P4), A4-B (P1–P4) |
| **#7** | Conservation of Momentum | $\vec{P}_{1i} = \vec{P}_{1f} + \vec{P}_{2f}$; $t = \sqrt{2h/g}$; $\vec{P} = \frac{m}{t}(d_x\hat{i} + d_y\hat{j})$ | 2D collision of equal-mass steel marbles; target stationary ($v_{2i}=0$); horizontal launch at height $h$ so all balls share same fall time $t$; ignore random error | A5 (P1–P3) |
| **#8** | Hooke's Law & Circular Motion | **Part 1:** $F_s = kx + F_0$ (slope $= k$, intercept $F_0 =$ pretension force)<br>**Part 2:** $F_c = \frac{4\pi^2 mr}{T^2}$ | $m \le 1.5\text{ kg}$ (or $1.9\text{ kg}$); spring horizontal during revolution; time 10 rotations; compare $F_c$ with $F_s$ at same extension $x$ | A3-A (Q9), A3-B (P6, P8), A6 (P2) |
| **#9** | Moments of Inertia (Lab Exam Basis) | $I_{\text{tot}} = m_h r_s^2\left(\frac{gt^2}{2h} - 1\right) \approx m_h r_s^2\frac{gt^2}{2h}$; $I_{\text{rod}} = \frac{1}{12}m\ell^2$; $I_{2m} = 2mR^2$; $I_{\text{disk}} = \frac{1}{2}mR^2$ | Approximation $\frac{gt^2}{2h} \gg 1$ valid for $2.0 \le t \le 6.0\text{ s}$ and $h \ge 0.7\text{ m}$; subtract shaft inertia $I_s$; wind disk string CCW | A6 (P3–P4), A7 (P1–P5) |
| **#10** | Static Friction | **Part 1 (Horizontal):** $F_A = \mu_s F_N = \mu_s mg$ (slope of $F_A$ vs. $F_N$)<br>**Part 2 (Incline):** $\mu_s = \tan\theta$ | Same block face & board location; no twisting force on spring scale; $\ge 8$ trials ($0$–$500\text{ g}$) in Part 1, 5 angle trials in Part 2; brute force error for $\tan\theta$ | A3-A (Q3, Q5), A4-A (P2), A7 (P3) |
