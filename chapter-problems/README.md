# Physics 111 Comprehensive Chapter Problem Bank (Chapters 1–10)

This directory contains **145 unique, deduplicated problems** extracted from all 9 uploaded chapter decks (`Chapter-1.pdf` through `Chapter_10 - Copy (1).pdf`), complete with step-by-step solutions and errata checks against the original lecture/handwritten notes.

## File Index

| File | Chapters & Topics | Problems | Source PDFs |
| :--- | :--- | :---: | :--- |
| [`chapter-01-units-vectors.md`](./chapter-01-units-vectors.md) | **Ch 1:** Units, Sig Figs, Vector Addition, Dot & Cross Products | 17 (Q1.1–Q1.17) | `Chapter-1.pdf` |
| [`chapter-02-03-kinematics-projectiles-ucm.md`](./chapter-02-03-kinematics-projectiles-ucm.md) | **Ch 2–3:** 1D/2D Kinematics, Free Fall, Projectiles, Relative Motion, UCM | 22 (Q2.1–Q2.22) | `Chapter-2-3.pdf`, `Chapter_2-3.pdf` |
| [`chapter-04-05-newtons-laws-friction-drag.md`](./chapter-04-05-newtons-laws-friction-drag.md) | **Ch 4–5:** Newton's Laws, Equilibrium, Inclines, Pulleys, Friction, Circular Dynamics, Drag | 30 (Q4.1–Q4.30) | `Chapter-4-5.pdf` |
| [`chapter-06-07-work-energy-power.md`](./chapter-06-07-work-energy-power.md) | **Ch 6–7:** Work, Springs, Energy Conservation, Non-Conservative Work, Power, $U(x)$ | 41 (Q6.1–Q6.41) | `Chapter_6-7.pdf`, `Chapter_6_7.pdf` |
| [`chapter-08-momentum-collisions-com.md`](./chapter-08-momentum-collisions-com.md) | **Ch 8:** Impulse, 1D/2D Elastic & Inelastic Collisions, Explosions, Center of Mass | 13 (Q8.1–Q8.13) | `Chapter_8 - Copy.pdf` |
| [`chapter-09-10-rotation-torque-angular-momentum.md`](./chapter-09-10-rotation-torque-angular-momentum.md) | **Ch 9–10:** Rotational Kinematics, Moment of Inertia, Torque, Rolling, Angular Momentum | 22 (Q9.1–Q9.10, Q10.1–Q10.12) | `Chapter_9 - Copy.pdf`, `Chapter_10 - Copy (1).pdf` |
| **Total** | **Chapters 1–10** | **145** | **9 PDFs** |

## Mapping to the Universal 6-Step Problem-Solving Pipeline

1. **System vs. Single Body (Ch 4–5, 6–7, 8, 9–10):** Treat multi-mass pulleys, collisions, and disk+clay drop problems as a coupled *system* first to eliminate internal tensions/impulses, then isolate a *single body* when internal forces ($T$, $N$, or contact force) are asked.
2. **Coordinate System & Rotation (Ch 1–5, 9–10):** Use standard $(+x\text{ right}, +y\text{ up})$ for projectiles and 2D collisions; rotate axes parallel/perpendicular to ramps for inclines; use radial/tangential $(r, t)$ or angular $(\theta, \omega, \alpha)$ axes for loops, banked curves, and rigid-body rotation.
3. **Force & Torque Inventory (Ch 4–5, 10):** Identify $\vec{F}_g, \vec{N}, \vec{f}_s/\vec{f}_k, \vec{T}, \vec{F}_{\text{spring}}, \vec{F}_{\text{applied}}, \vec{F}_{\text{drag}}$ and their lever arms $r_\perp$ about the chosen pivot.
4. **Energy, Momentum & Rotational Equivalents (Ch 6–10):** Switch from $\vec{F}=m\vec{a}$ to Work–Energy whenever displacement/height/spring stretch is given without time; use Impulse–Momentum during brief collisions/explosions; use $\vec{\tau}=I\vec{\alpha}$ and $L=I\omega$ for spinning/rolling bodies.
5. **Friction Regimes (Ch 5, 6–7, 10):** Check $f_{s,\max} = \mu_s N$ for impending slip or static centripetal grip; use $f_k = \mu_k N$ and $W_f = -f_k s$ during sliding; note static friction does **zero** work in pure rolling without slipping.
6. **Time-Dependent vs. Position-Dependent Laws (Ch 2, 6–8):** Integrate $a(t)$ or $F(t)$ over time for velocity/impulse (e.g., Q8.1); integrate $F(x)$ over position for work (Q6.1, Q6.19) or differentiate $U(x)$ for equilibrium forces (Q6.13, Q6.36–Q6.37).

## Errata Caught in the Original Slides / Handwritten Notes

- **Q2.22 (`Chapter-2-3`):** Wind turbine blade acceleration angle is $68^\circ$ (handwritten note wrote $44.5^\circ$).
- **Q4.7 (`Chapter-4-5`):** Prompt asks for *acceleration* while the multiple-choice options give *net force* in Newtons.
- **Q6.15 (`Chapter_6_7 p.4`):** Handwritten note solved $W_g$ via $\Delta K - W_P$ while omitting friction work on a rough incline, yielding $-13{,}048\text{ J}$ instead of the exact $W_g = -mgs\sin 30^\circ = -10{,}300\text{ J}$.
- **Q6.18 (`Chapter_6_7 p.7–8`):** Handwritten note omitted spring 2's outward pull on block A ($0.57\text{ m}$ vs. the coupled solution $0.53\text{ m}$ in `Chapter_6-7 p.40`).
- **Q6.20 (`Chapter_6-7 p.42` vs. `Chapter_6_7 p.10`):** Ambiguous natural length yields $44\text{ N/m}$ if $L_0 = 1.4\text{ m}$ vs. $15\text{ N/m}$ if $1.4\text{ m}$ is an initial stretch; both are documented.
- **Q10.10 (`Chapter_10 p.15`):** Handwritten note used $I = \frac{2}{5}mR^2$ (solid sphere) instead of $I = \frac{1}{2}mR^2$ (solid disk); the correct disk formula gives $h = 5.61\text{ m}$ (Answer A).
- **Q10.11 (`Chapter_10 p.16`):** Handwritten note wrote angular momentum direction as "east"; by the right-hand rule for a wheel rolling North, $\vec{L}$ points **west** (Answer A).
