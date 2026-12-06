# Part I. Classical mechanics

State and law, the Hamiltonian, symmetry and conservation, the symmetries of space and time, the Lagrangian picture, kinetic and potential energy.

## State and law

General principles, true for any deterministic system, from a coin to a planet.

### State
- id: sl.state
- kind: definition
- tag: definition

everything one needs to know to predict the future. All possible states form the state space.

### Law
- id: sl.law
- kind: definition
- tag: definition
- rests on: sl.state

the rule that moves the state forward in time.

### Conservation of information
- id: sl.info
- kind: requirement
- tag: requirement on any law
- rests on: sl.law

one arrow in, one arrow out. Trajectories never merge or split, so the present state determines both the future and the past.

- Caveat, chaos: the law stays deterministic, but small errors in the initial state grow, so prediction fails in practice.

### Chaos
- id: sl.chaos
- kind: definition
- rests on: sl.law
- stated: inside sl.info

The law stays deterministic, but small errors in the initial state grow, so prediction fails in practice.

### Conserved quantity
- id: sl.conserved
- kind: definition
- tag: definition
- rests on: sl.law

a function on the state space that stays constant along every trajectory.

- Conserved quantities are the part of the future that chaos cannot take from us: even when the state itself cannot be predicted, they are known exactly forever.

## The Hamiltonian: flow, action, fronts

One function on the state space, the Hamiltonian, fixes the whole law. The law is read here in three ways: as a flow of all the states at once, as the choice of a path by its action, and as a moving front of the action. Each reading holds the whole law, with its own form of the conservation of energy and of information.

### Phase space
- id: hp.phase
- kind: postulate
- tag: postulate
- rests on: sl.state

in mechanics the state is a point (q, p). Here q stands for any coordinates (positions, angles, and so on) and p for their momenta, one for each coordinate; with n particles in d spatial dimensions there are d·n of each.

```math
\dim(\text{phase space}) = 2\,d\,n
```

### Hamiltonian
- id: hp.H
- kind: postulate
- tag: postulate
- rests on: hp.phase

a function on phase space, H(q, p). It is the energy of the system. It does not depend on the time: the law is the same at all times.

### Law of motion
- id: hc.eqs
- kind: postulate
- tag: postulate, Hamilton's equations
- graph label: Law of motion: Hamilton's equations
- rests on: hp.H, sl.law

the Hamiltonian fixes the velocity of the state. Each coordinate changes as fast as H grows with its momentum, and each momentum as fast as H falls with its coordinate.

```math
\dot q_i = \frac{\partial H}{\partial p_i}, \qquad \dot p_i = -\frac{\partial H}{\partial q_i}
```

The equations are of first order: the state now fixes its own rate of change.

### Phase flow
- id: hp.flow
- kind: definition
- tag: definition
- rests on: hc.eqs

the law moves all states at once. At every point of phase space it fixes a velocity, and every state follows the velocity at the point where it is. So phase space flows like a liquid, and a region of states is carried along and changes its shape. The flow over a time t takes each state to the state it becomes.

- H is smooth and does not depend on the time, so the velocity field is smooth and steady. Then exactly one trajectory passes through every state: the state has one future and one past, and the trajectories are fixed curves that never cross or merge. Run backwards, the flow is the flow of −H.
- This much is true of any smooth steady flow, and it is not yet conservation of information: such a flow can still draw the states ever closer together. What forbids this is the special form of this velocity field (see Conservation of information below).

### The flow goes along the level lines of H
- id: hp.lines
- kind: consequence
- tag: ← Law of motion, read as a picture
- rests on: hp.flow

for one coordinate, draw q to the right and p upward, and picture H(q, p) as a landscape over this plane. The velocity of the flow is the gradient of H turned a quarter turn clockwise.

```math
(\dot q,\ \dot p) = \Big(\frac{\partial H}{\partial p},\ -\frac{\partial H}{\partial q}\Big), \qquad \nabla H = \Big(\frac{\partial H}{\partial q},\ \frac{\partial H}{\partial p}\Big), \qquad (\dot q,\ \dot p)\cdot\nabla H = 0
```

- The flow neither climbs nor descends: at every point it goes along the level line of H, the contour line of the landscape.
- Downhill is always on its right. So it goes clockwise around a minimum of H and anticlockwise around a maximum.
- The steeper the slope, the faster the flow. Where the landscape is level, the state is at rest: an equilibrium. Around a minimum or a maximum the neighbouring states circle; past a saddle they come and go.
- With several coordinates the same holds in every plane (qᵢ, pᵢ), for H as a function of that pair alone.

### Conservation of energy
- id: hp.energy
- kind: consequence
- tag: ← the above: the velocity is perpendicular to the gradient
- rests on: hp.lines, sl.conserved

motion along the level lines does not change H.

```math
\frac{dH}{dt} = \sum_i\Big(\frac{\partial H}{\partial q_i}\,\dot q_i + \frac{\partial H}{\partial p_i}\,\dot p_i\Big) = \sum_i\Big(\frac{\partial H}{\partial q_i}\frac{\partial H}{\partial p_i} - \frac{\partial H}{\partial p_i}\frac{\partial H}{\partial q_i}\Big) = 0
```

The energy is a conserved quantity, and the state stays for ever on one level surface H = E. With one coordinate this surface is a level line.

- The energy is conserved because the law is the same at all times: the calculation uses that H does not contain the time.

### Conservation of information
- id: hc.liouville
- kind: consequence
- tag: ← Law of motion: the velocity field has no divergence
- graph label: Liouville's theorem: information is conserved
- rests on: hp.flow, sl.info

the flow through phase space neither compresses nor expands volume (Liouville's theorem). A region of states can change its shape but never shrinks, so trajectories cannot converge: this is the continuous form of "one arrow in, one arrow out" from State and law.

```math
\sum_i\left(\frac{\partial \dot q_i}{\partial q_i} + \frac{\partial \dot p_i}{\partial p_i}\right) = \sum_i\left(\frac{\partial^2 H}{\partial q_i\,\partial p_i} - \frac{\partial^2 H}{\partial p_i\,\partial q_i}\right) = 0
```

- So the flow has no attractors: no region of states is drawn into a point or onto one orbit.

### The flow is fast where the level lines are close
- id: hp.flux
- kind: consequence
- tag: ⇔ Liouville's theorem, for one coordinate
- rests on: hc.liouville, hp.energy

the level lines H = E and H = E + dE bound a strip, and the states between them stay between them. The width of the strip is dE/|∇H|: narrow on a steep slope, wide on a gentle one. The flow moves along it with the speed |∇H|, so the product does not depend on the place:

```math
\text{speed}\times\text{width} = |\nabla H|\cdot\frac{dE}{|\nabla H|} = dE
```

The same area of the phase plane, dE per unit time, crosses every section of the strip. The states flow like an incompressible liquid in a channel: fast through the narrows, slowly through the wide places, and nowhere do they pile up or thin out. H is the stream function of this flow: the area that crosses any line between two states, per unit time, is the difference of H between them.

- The scales chosen for q and p cancel in the product: an area of the phase plane has the units of action, and action per unit time is energy.
- Conversely, a flow that keeps to the level lines of a function and conserves area is the flow of that function, or of a function of it, taken as H. With one coordinate, conservation of energy and conservation of information together fix the form of the law.

### Period of a closed orbit
- id: hp.period
- kind: consequence
- tag: ← the above
- rests on: hp.flux

a closed level line H = E is an orbit, and it encloses the area A(E). The strip between the orbits E and E + dE has the area dA. In one turn the whole strip passes through any of its sections, and the area dE passes per unit time, so the turn takes

```math
T(E) = \frac{dA}{dE}, \qquad A(E) = \oint p\,dq
```

- On a level line through a saddle of H the period is infinite: near the saddle the slope vanishes, the strip widens, and the flow almost stops.
- If the period depends on the energy, neighbouring orbits turn at different rates, and a patch of states is drawn out into an ever thinner spiral of the same area.

### Recurrence
- id: hp.recur
- kind: consequence
- tag: ← Liouville's theorem
- rests on: hc.liouville, hp.energy

if the motion is confined to a finite volume of phase space, almost every state returns as close as one likes to where it started, and does so again and again, even if its orbit never closes (Poincaré's recurrence theorem). Follow a small region of states at equal intervals of time. Its images all have its volume, so in a finite volume they cannot all be separate. Two of them overlap, and, running the flow backwards, the region itself overlaps one of its later images. In an infinite volume the images can all be separate, and a state need not return.

- The time of return grows steeply with the number of particles. For a macroscopic body it is far longer than the age of the universe, so the return is never seen.

### Action in phase space
- id: hp.action
- kind: consequence
- tag: ⇔ the law
- rests on: hc.eqs

every path q(t), p(t) through phase space, followed by the system or not, is given a number, its action:

```math
S = \int_{t_0}^{t_1} \Big(\sum_i p_i\,\dot q_i - H(q, p)\Big)\,dt = \int \Big(\sum_i p_i\,dq_i - H\,dt\Big)
```

Change the path a little, q and p independently:

```math
\delta S = \Big[\sum_i p_i\,\delta q_i\Big]_{t_0}^{t_1} + \int_{t_0}^{t_1} \sum_i\Big[\delta p_i\Big(\dot q_i - \frac{\partial H}{\partial p_i}\Big) - \delta q_i\Big(\dot p_i + \frac{\partial H}{\partial q_i}\Big)\Big]\,dt
```

With q fixed at the endpoints the first term vanishes. In between, δq_i and δp_i are arbitrary, so the integral vanishes for every change only if both brackets vanish at every moment. The action is stationary exactly on the paths that obey Hamilton's equations, the lines of the flow:

```math
\delta S = 0 \quad\Longleftrightarrow\quad \dot q_i = \frac{\partial H}{\partial p_i}, \qquad \dot p_i = -\frac{\partial H}{\partial q_i}
```

### Stationary action as a picture
- id: hp.balance
- kind: consequence
- tag: ← the above, for one coordinate
- graph label: Stationary action as a picture: δA = δH dt
- rests on: hp.action, hp.energy, hp.flux, hp.period

shift a short piece of a path, the piece passed in a time dt. The first term of the action, ∫ p dq, changes by the area δA between the shifted piece and the original one, because the two pieces together make a closed loop. The second term changes by δH dt, where δH is how much higher in H the shifted piece runs. Both are positive for a shift to the left of the motion, which is uphill. The action is stationary when the two balance for every shift:

```math
\delta S = \delta A - \delta H\,dt = 0
```

- A shift along the path sweeps no area, so H cannot change along the path: the path keeps to a level line (← Conservation of energy).
- A shift across the path by a width w sweeps the area speed × w × dt and raises H by |∇H| w. So the speed is the slope, and speed × width = dE again (← The flow is fast where the level lines are close).
- Shift a whole closed orbit to the next level, E + dE. The area inside grows by dA, and H is higher by dE for the whole period T. The balance dA = T dE is the period again (← Period of a closed orbit).

The principle of stationary action and the flow between the level lines are one statement, written in two ways.

### The flow conserves ∮ p dq
- id: hp.loop
- kind: consequence
- tag: ← the endpoint term of δS
- rests on: hp.action, hp.flow, hc.liouville

take a closed loop of states and let the flow carry it from t₀ to t₁. From one state of the loop to the next, the action of the trajectory changes by the endpoint term alone, because the trajectories obey the law. Around the whole loop the action returns to its value, so the endpoint terms cancel:

```math
\oint \sum_i p_i\,dq_i\,\Big|_{t_1} = \oint \sum_i p_i\,dq_i\,\Big|_{t_0}
```

- With one coordinate ∮ p dq is the area inside the loop: Liouville's theorem again, now from the action.
- With several coordinates it is the sum of the areas of the shadows of the loop on the planes (qᵢ, pᵢ). Its conservation says more than Liouville's theorem, and the conservation of volume follows from it.
- Conversely, a smooth flow that conserves ∮ p dq around every loop obeys, near every point, Hamilton's equations with some H. In this strong form the conservation of information fixes the form of the law.

### Action as a function of the endpoint
- id: hj.S
- kind: definition
- tag: definition, Hamilton's principal function
- rests on: hp.action

S(q, t) is the action along the actual path from a fixed (q₀, t₀) to (q, t).

### Its derivatives
- id: hj.der
- kind: consequence
- tag: ← move the endpoint of the actual path: the integral in δS vanishes along it, so δS = Σ pᵢδqᵢ at the end; and along the path dS/dt = Σ pᵢq̇ᵢ − H
- graph label: Derivatives of the action: p and −H
- rests on: hj.S

```math
dS = \sum_i p_i\,dq_i - H\,dt: \qquad \frac{\partial S}{\partial q_i} = p_i, \qquad \frac{\partial S}{\partial t} = -H
```

- The energy stands to the time as the momentum stands to the coordinate. The pair returns as the 4-momentum in relativity and as the phase of a wave in quantum mechanics.
- Moving the starting point instead gives the opposite signs: ∂S/∂q₀ᵢ = −p₀ᵢ and ∂S/∂t₀ = H₀. So the action between two points holds the whole motion between them: its derivatives at the two ends are the two momenta.

### Hamilton–Jacobi equation
- id: hj.eq
- kind: consequence
- tag: ← the above: put p = ∂S/∂q into ∂S/∂t = −H
- rests on: hj.der

one first-order partial differential equation for one function S(q, t) instead of 2dn equations of motion.

```math
\frac{\partial S}{\partial t} + H\Big(q, \frac{\partial S}{\partial q}\Big) = 0
```

- One solution describes a whole family of motions: at every point it gives the momentum p = ∂S/∂q of the trajectory that passes there.

### The fronts move at E/p
- id: hj.fronts
- kind: consequence
- tag: ← Its derivatives: follow a surface S = const
- rests on: hj.der, hc.eqs

the surfaces S = const in the space of coordinates are the fronts of the action. The momentum says how closely they are packed, and the energy how fast they pass a fixed point. A point that keeps to one front moves so that

```math
\sum_i p_i\,dq_i = H\,dt, \qquad \text{with one coordinate:}\quad u = \frac{E}{p}
```

- The state moves with q̇ = ∂H/∂p, which is a different velocity. It does not ride on a front: it crosses the fronts at the rate Σ pᵢq̇ᵢ − H, which vanishes only if H is proportional to the momentum, as it is for light.
- A constant added to H changes the speed of the fronts and not the motion. In quantum mechanics they are the fronts of a wave: E/p is its phase velocity and ∂E/∂p its group velocity (see Dispersion).

### Trajectories are the rays of the fronts
- id: hj.rays
- kind: consequence
- tag: ⇔ the law; ← the Hamilton–Jacobi equation, differentiated with respect to α_k and to qᵢ
- rests on: hj.eq, hj.fronts, hc.eqs, hp.loop

the Hamilton–Jacobi equation speaks of fronts, not of trajectories. They return as the places where neighbouring solutions keep in step. Let the solutions S(q, t; α) differ in constants α_k, one for each coordinate. Neighbours are in step where ∂S/∂α_k has a given value, and a moving point keeps this value if

```math
\frac{d}{dt}\,\frac{\partial S}{\partial\alpha_k} = \sum_j \frac{\partial p_j}{\partial\alpha_k}\Big(\dot q_j - \frac{\partial H}{\partial p_j}\Big) = 0 \quad\Longrightarrow\quad \dot q_j = \frac{\partial H}{\partial p_j}
```

Its momentum is that of the family where it stands, p = ∂S/∂q, and changes as it moves:

```math
\dot p_i = \frac{\partial p_i}{\partial t} + \sum_j \dot q_j\,\frac{\partial p_i}{\partial q_j} = -\frac{\partial H}{\partial q_i}
```

These are Hamilton's equations: the trajectories are to the fronts what rays are to a wave.

- One solution with as many constants as coordinates thus gives every motion without integrating the equations of motion (Jacobi's theorem).
- The last step uses ∂p_j/∂qᵢ = ∂pᵢ/∂q_j: the momenta of a family are a gradient, with ∮ Σ pᵢdqᵢ = 0 around every loop of its states. The flow keeps them so (← The flow conserves ∮ p dq).

### Conserved energy
- id: hj.energy
- kind: consequence
- tag: ← Conservation of energy
- graph label: Hamilton–Jacobi with conserved energy
- rests on: hj.eq, hj.rays, hp.energy, hp.period

the energy E is constant along the path, and the action splits into a part that depends on the path in space and a part that depends on the time. W is the action without its time part, a function of the endpoint and of the energy.

```math
S = W - E\,(t - t_0), \qquad W = \int \sum_i p_i\,dq_i, \qquad H\Big(q, \frac{\partial W}{\partial q}\Big) = E
```

```math
dW = \sum_i p_i\,dq_i + (t - t_0)\,dE: \qquad \frac{\partial W}{\partial E} = t - t_0
```

- Time is the derivative of the action with respect to the energy, as the energy is minus its derivative with respect to the time.
- ∂W/∂E = t − t₀ keeps ∂S/∂E constant along the motion: the state is where the fronts of neighbouring energies keep in step (← Trajectories are the rays of the fronts).
- In one turn of a closed orbit W grows by ∮ p dq = A(E) and the time by the period: T = dA/dE, the period of a closed orbit again, now from the fronts.
- Among the paths of one energy from q₀ to q, taken in whatever time, the actual one makes W stationary (Maupertuis' principle; for light, Fermat's).

### One law, three readings
- id: hp.three
- kind: summary
- tag: ← all of the above
- rests on: hp.lines, hp.energy, hc.liouville, hp.period, hp.action, hp.balance, hp.loop, hj.eq, hj.rays, hj.energy

any of the three columns can be taken as the postulate: each holds the whole law.

|  | A flow of states | The action of a path | Fronts of the action |
| --- | --- | --- | --- |
| The law | the velocity is ∇H turned a quarter turn | δS = 0: the area swept is δH dt | ∂S/∂t + H(q, ∂S/∂q) = 0; the trajectories are its rays |
| Energy | the velocity is perpendicular to ∇H | a shift along the path sweeps no area | the time splits off: S = W − E(t − t₀) |
| Information | the velocity has no divergence | ∮ p dq around a loop of states is kept | the momenta of a family stay a gradient |
| Period T = dA/dE | the strip of area dA is crossed at the rate dE | the orbit shifted one level up: dA = T dE | W grows by A(E) in a turn; ∂W/∂E is the time |

Each returns in quantum mechanics: as the unitary evolution of the state, as the phase carried by a path, and as the fronts of a wave.

## Symmetry and conservation

The Hamiltonian is one function among many, and every one of them moves the states by the same rule. The bracket of two functions says how fast one of them changes along the flow of the other. A symmetry is a flow that leaves the law as it is, and the function that generates it is then conserved: one fact, read in two directions. Everything here holds for any H(q, p).

### Every function generates a flow
- id: hc.flows
- kind: definition
- tag: definition, ← Phase flow with any function in place of H
- rests on: hp.flow, hp.energy, hc.liouville, hp.loop

take any function G(q, p) in place of H, and a parameter s in place of the time. The same equations move every state, and G is called the generator of this flow.

```math
\frac{dq_i}{ds} = \frac{\partial G}{\partial p_i}, \qquad \frac{dp_i}{ds} = -\frac{\partial G}{\partial q_i}
```

What was shown for the flow of H used only the form of these equations, so it holds for every G:

- the flow goes along the level surfaces of G and does not change G (← Conservation of energy);
- it conserves the volume of phase space (← Liouville's theorem) and ∮ Σ pᵢdqᵢ around every loop of states (← The flow conserves ∮ p dq).

Motion in time is one of these flows: the flow of H, with s = t. The simplest flows are shifts. pᵢ generates the shift of its own coordinate, dqᵢ/ds = 1 with nothing else changing, and qᵢ generates the shift of pᵢ backwards.

### Poisson bracket
- id: hp.bracket
- kind: definition
- tag: definition
- rests on: hc.flows

the rate at which a function F changes along the flow of a function G.

```math
\{F, G\} \equiv \frac{dF}{ds} = \sum_i \left(\frac{\partial F}{\partial q_i}\frac{\partial G}{\partial p_i} - \frac{\partial F}{\partial p_i}\frac{\partial G}{\partial q_i}\right)
```

- The flow itself is written with it: dqᵢ/ds = {qᵢ, G} and dpᵢ/ds = {pᵢ, G}.
- With one coordinate the bracket is the area of the parallelogram built on the two gradients, |∇F| |∇G| sin θ, where θ is the angle from ∇F to ∇G. It vanishes where the level lines of F and of G touch: there each flow runs along the level line of the other function.
- An area of the phase plane is an action, so the bracket has the units of F times G divided by action.

### Properties of the bracket
- id: hc.props
- kind: definition
- tag: ← definition of the bracket
- rests on: hp.bracket

- antisymmetry: {F, G} = −{G, F}. F changes along the flow of G as fast as G changes along the flow of F, with the opposite sign. So {F, G} = 0 ⇔ {G, F} = 0, and {F, F} = 0;
- linearity: {F, G + K} = {F, G} + {F, K}. A constant has zero bracket with every function: it generates no flow;
- the product rule: {F, GK} = {F, G} K + G {F, K}, because the bracket is a derivative;
- the Jacobi identity: {F, {G, K}} + {G, {K, F}} + {K, {F, G}} = 0. It says that a flow treats a bracket as a product: along the flow of K, d{F, G}/ds = {dF/ds, G} + {F, dG/ds};
- basic brackets:

```math
\{q_i, q_j\} = 0, \qquad \{p_i, p_j\} = 0, \qquad \{q_i, p_j\} = \delta_{ij}
```

### Canonical transformation
- id: hc.canon
- kind: definition
- tag: definition
- rests on: hc.props, hc.flows

a change of variables (q, p) → (Q, P) that keeps ∮ Σ pᵢdqᵢ around every loop of states.

```math
\oint \sum_i P_i\,dQ_i = \oint \sum_i p_i\,dq_i
```

Equivalently, it keeps the basic brackets.

```math
\{Q_i, Q_j\} = 0, \qquad \{P_i, P_j\} = 0, \qquad \{Q_i, P_j\} = \delta_{ij}
```

Then every Poisson bracket has the same value in both sets of variables, and every flow obeys the same equations with the same generator. The new variables are as good as the old ones, and a region of states has the same volume in both.

- With one coordinate ∮ p dq is the area inside the loop. A change of variables keeps every area exactly when its Jacobian is 1, and the Jacobian is {Q, P}.
- The flow of every function is a canonical transformation for each s (← Every function generates a flow). Motion itself is one, generated by H. Conversely, a smooth flow of canonical transformations is, near every point, the flow of some function (← The flow conserves ∮ p dq).
- A change of coordinates q → Q(q), such as Cartesian to polar, with the momenta transformed to match, is canonical. So is the swap Q = p, P = −q: coordinates and momenta are on an equal footing.

### The mismatch of two flows is the flow of the bracket
- id: hc.commute
- kind: consequence
- tag: ← δA = ε{A, F} + the Jacobi identity
- rests on: hc.props

take a small step ε along the flow of F and a small step η along the flow of G. To first order the result does not depend on the order of the two steps. The mismatch appears at second order, and it is again a step of a flow, generated by the bracket of the two generators.

```math
\delta_F A = \varepsilon\,\{A, F\}, \qquad \delta_F\,\delta_G A - \delta_G\,\delta_F A = \varepsilon\eta\,\{A, \{G, F\}\}
```

- If the bracket is a constant, it generates nothing, and the two flows commute exactly. The shifts of a coordinate and of its own momentum are such a pair: {qᵢ, pᵢ} = 1.

### The law for any function
- id: hp.motion
- kind: consequence
- tag: ← Law of motion: the motion is the flow of H
- rests on: hc.eqs, hp.bracket

along the motion every function F(q, p) changes at the rate of its bracket with H. For F = qᵢ and F = pᵢ these are Hamilton's equations.

```math
\dot F = \{F, H\}
```

### Functions that depend on time explicitly
- id: hc.time
- kind: consequence
- tag: ← the above + chain rule
- rests on: hp.motion

for F(q, p, t) the change with the time itself is added.

```math
\dot F = \frac{\partial F}{\partial t} + \{F, H\}
```

### When a quantity is conserved
- id: hc.when
- kind: consequence
- tag: ← the above + antisymmetry
- rests on: hc.time, hc.props, sl.conserved

```math
\dot F = 0 \;\Longleftrightarrow\; \{H, F\} = \frac{\partial F}{\partial t}
```

If F does not depend on t explicitly:

```math
\dot F = 0 \;\Longleftrightarrow\; \{F, H\} = 0 \;\Longleftrightarrow\; \{H, F\} = 0
```

The motion then runs along the level surfaces of F, as it runs along those of H.

### Symmetry
- id: hc.sym
- kind: definition
- tag: definition
- rests on: hc.canon, hc.eqs

a canonical transformation that takes every motion into a motion: transform the state at each moment of a motion, and the new states again obey the law.

- A transformation that does not depend on the time is a symmetry exactly when it leaves H unchanged, up to an added constant: the new variables then obey Hamilton's equations with the same H.
- A symmetry may itself depend on the time, as a boost does (next section).
- A continuous symmetry is a flow and has a generator. A reflection, q → −q with p → −p, can be a symmetry too, but it has none.
- Only canonical transformations count. If H is quadratic in q and p, doubling both takes every motion into a motion; but it changes ∮ p dq, and no conserved quantity belongs to it.

### Noether's theorem
- id: hc.noether
- kind: consequence
- tag: ← antisymmetry of the bracket
- rests on: hc.sym, hc.when

a flow is a symmetry exactly when it has a conserved generator. Let F not contain the time. Along the flow of F the Hamiltonian changes at the rate {H, F}. Along the motion, which is the flow of H, the function F changes at the rate {F, H}. By antisymmetry the two are one number with opposite signs:

```math
\frac{dH}{ds} = \{H, F\} = -\{F, H\} = -\frac{dF}{dt}
```

So the flow of F leaves H unchanged exactly when the flow of H leaves F unchanged. Symmetries and conserved quantities come in pairs, both ways.

In general F may contain the time, and its flow is then a different transformation at each moment. Shift each state of a motion by a small step ε of the flow: the shifted states obey Hamilton's equations with H + εḞ in place of H, where Ḟ = ∂F/∂t + {F, H} (← the Jacobi identity). The law is the same exactly when Ḟ does not depend on the state. Then F, less a function of the time alone, generates the same flow and is conserved: again a symmetry with its conserved generator. Such a symmetry does change H, by just as much as its own dependence on the time calls for:

```math
\delta H = \varepsilon\,\{H, F\} = \varepsilon\,\frac{\partial F}{\partial t} \quad\Longleftrightarrow\quad \dot F = 0
```

- The motion is the flow of H, and H is conserved: the pair is the shift in time and the energy (← Conservation of energy).
- If H does not contain a coordinate qᵢ, the shift of qᵢ is a symmetry, and its generator pᵢ is conserved.

### Poisson's theorem
- id: hc.poisson
- kind: consequence
- tag: ← the Jacobi identity
- rests on: hc.noether, hc.commute

the bracket of two conserved quantities is conserved.

```math
\frac{d}{dt}\{F, G\} = \{\dot F, G\} + \{F, \dot G\}
```

In terms of flows: the mismatch of two symmetries is a symmetry (← The mismatch of two flows is the flow of the bracket). The symmetries of a law form a closed family, and the brackets of their generators tell how it is built.

## Symmetries of space and time

In this section the system is n particles in space: the coordinates are their Cartesian positions x_a, three for each particle, with the momenta p_a. Space and time have symmetries, and the law of an isolated system is required to share them. Each symmetry has its conserved generator, and together the requirements fix the form of H, up to what the particles do to one another.

### Homogeneity and isotropy
- id: gi.homog
- kind: requirement
- tag: requirement
- rests on: hc.sym, hp.H

the law of an isolated system singles out no moment of time, no place and no direction. A shift in time, a shift of the whole system in space and a turn of the whole system about any axis are symmetries: they leave H as it is.

- Time is homogeneous: H does not contain the time (← Hamiltonian).
- Space is homogeneous: H does not change when every position is shifted by the same step.
- Space is isotropic: H does not change when all the positions and all the momenta are turned together about any axis.

The requirement is on the law, not on the states: a state need not look the same from every place or in every direction, but its shifted and turned copies move by the same law. A part of a system, taken alone, need not have these symmetries. A stone near the Earth cannot be shifted upwards without a change in its motion; the stone and the Earth together can.

### Momentum generates shifts
- id: gi.shift
- kind: consequence
- tag: ← Noether's theorem, for shifts in space
- rests on: gi.homog, hc.noether, hc.flows

the flow of n̂·P, where P is the sum of all the momenta and n̂ a unit vector, moves every particle by the same step along n̂ and changes no momentum.

```math
\vec P = \sum_a \vec p_a, \qquad \frac{d\vec x_a}{ds} = \{\vec x_a,\ \hat n\cdot\vec P\} = \hat n, \qquad \frac{d\vec p_a}{ds} = 0
```

Space is homogeneous, so this flow is a symmetry, and the total momentum is conserved.

```math
\{\vec P, H\} = -\sum_a \frac{\partial H}{\partial \vec x_a} = 0
```

- H depends on the positions only through the differences x_a − x_b.
- Only the sum is conserved. The particles pass momentum to one another, and what one gains the others lose.

### Angular momentum generates rotations
- id: gi.rot
- kind: consequence
- tag: ← Noether's theorem, for rotations
- rests on: gi.homog, hc.noether, hc.flows

the flow of n̂·L turns the positions and the momenta of all the particles about the axis n̂, through the angle s.

```math
\vec L = \sum_a \vec x_a\times\vec p_a, \qquad \frac{d\vec x_a}{ds} = \hat n\times\vec x_a, \qquad \frac{d\vec p_a}{ds} = \hat n\times\vec p_a
```

Space is isotropic, so this flow is a symmetry, and the angular momentum is conserved: {L, H} = 0.

- H depends on the positions and the momenta only through quantities that a turn does not change, such as lengths and scalar products.

### Angular momentum algebra
- id: hc.angular
- kind: consequence
- tag: ← basic brackets + product rule
- rests on: gi.rot, hc.commute, hc.poisson

rotations about different axes do not commute: the mismatch of two small rotations about x and y is a rotation about z (← The mismatch of two flows is the flow of the bracket).

```math
\{L_x, L_y\} = L_z, \qquad \{L_y, L_z\} = L_x, \qquad \{L_z, L_x\} = L_y
```

- By Poisson's theorem, if two components of L are conserved, so is the third.
- The bracket with L tells how a quantity turns. A vector V, such as x_a, p_a, P or L itself, has {V_i, L_j} = ε_ijk V_k. A scalar, such as p_a² or the distance |x_a − x_b|, has zero bracket with L.

### Boost
- id: gi.boost
- kind: definition
- tag: definition, Galilean boost
- rests on: hc.canon

gives every particle the same additional velocity ε. At the time t it shifts every position by εt, and every momentum in proportion to ε. The coefficient m_a is a constant of the particle: its mass.

```math
\delta\vec x_a = \vec\varepsilon\,t, \qquad \delta\vec p_a = m_a\,\vec\varepsilon
```

- A boost is the passage to a frame of reference that moves with the velocity −ε.
- It is a different transformation at each moment, and canonical at each: a shift of the positions together with a shift of the momenta.

### Centre of mass
- id: gi.cm
- kind: definition
- tag: definition
- rests on: gi.boost, gi.shift

the total mass M and the mean position X of the particles, each weighted by its mass.

```math
M = \sum_a m_a, \qquad \vec X = \frac{1}{M}\sum_a m_a\,\vec x_a, \qquad \{X_i, P_j\} = \delta_{ij}
```

X and P are a canonical pair. Under shifts and boosts the whole system behaves as one particle of mass M at X with the momentum P: a shift moves X by the common step, and a boost shifts X by εt and P by Mε.

### Generator of boosts
- id: gi.gen
- kind: consequence
- tag: ← Every function generates a flow
- rests on: gi.cm, hc.flows

the function whose flow is the boost. It contains the time explicitly, because the boost is a different transformation at each moment.

```math
\vec K = t\,\vec P - M\vec X, \qquad \delta G = \{G,\ \vec\varepsilon\cdot\vec K\}: \qquad \delta\vec x_a = \vec\varepsilon\,t, \quad \delta\vec p_a = m_a\,\vec\varepsilon
```

### Principle of relativity
- id: gi.rel
- kind: requirement
- tag: requirement
- rests on: gi.gen, gi.homog, hc.noether

the laws are the same in all frames of reference that move uniformly relative to one another. Such frames are called inertial. A boost is then a symmetry, and its generator K is conserved (← Noether's theorem).

- Velocity has no absolute meaning: no experiment inside an isolated system shows how fast the system moves as a whole.
- K itself is conserved, and not only K less some function of the time (← Noether's theorem): such a function would be a vector that the law singles out, and space is isotropic.

### When K is conserved
- id: gi.when
- kind: consequence
- tag: ← Functions that depend on time explicitly
- rests on: gi.rel, hc.time, gi.shift

the total momentum is the total mass times the velocity of the centre of mass.

```math
\dot{\vec K} = \vec P + t\,\{\vec P, H\} - M\{\vec X, H\} = \vec P - M\dot{\vec X} = 0 \;\Longleftrightarrow\; \sum_a m_a\,\frac{\partial H}{\partial \vec p_a} = \vec P
```

- {P, H} = 0 because space is homogeneous (← Momentum generates shifts). Relativity adds a second condition, on the way H depends on the momenta.
- P is constant, so the centre of mass moves uniformly, whatever the particles do to one another: X(t) = X(0) + (P/M) t. This is the law of inertia for the system as a whole.

### Form of H
- id: gi.form
- kind: consequence
- tag: ← the conditions that shifts, rotations and boosts put on H
- graph label: Galilean-invariant form of H
- rests on: gi.when, gi.rot

the energy of the motion as a whole splits off, and the rest, H_int, knows nothing of that motion.

```math
H = \frac{\vec P^{\,2}}{2M} + H_{\text{int}}
```

The first term satisfies the condition of relativity by itself, since Σ m_a ∂(P²/2M)/∂p_a = P. So H_int must not change when every p_a is shifted by m_a ε, nor when every x_a is shifted by the same step. It depends only on the relative positions x_a − x_b and the relative velocities p_a/m_a − p_b/m_b, and on these only through scalars.

- The system as a whole moves as one free particle of mass M: uniformly, with the energy P²/2M.
- A boost changes the energy by ε·P. It changes neither H_int nor anything that happens inside the system.

### A free particle has H = p²/2m
- id: gi.free
- kind: special case
- tag: ← Form of H, for one particle
- rests on: gi.form

a particle alone has nothing to be relative to, so H_int is a constant, and a constant in H changes nothing.

```math
H = \frac{\vec p^{\,2}}{2m}, \qquad \dot{\vec x} = \frac{\vec p}{m}, \qquad \dot{\vec p} = 0
```

- The particle moves uniformly in a straight line: the law of inertia.
- The kinetic energy p²/2m is not a postulate. It is the only H of a single particle that has the symmetries of space and time, and the mass in it is the constant by which a boost shifts the momentum.
- For particles that do not act on one another, H is the sum of such terms.

### The generators of boosts and translations do not commute
- id: gi.algebra
- kind: consequence
- tag: ← {x_ai, p_bj} = δ_ab δ_ij
- rests on: gi.gen, hc.commute

their bracket is the constant −M. A constant generates nothing, so the transformations themselves commute (← The mismatch of two flows is the flow of the bracket), unlike rotations; but the total mass appears in the algebra of the symmetries, and in quantum mechanics it shows up as a phase.

```math
\{K_i, P_j\} = -M\,\delta_{ij}
```

### Ten symmetries, ten conserved quantities
- id: gi.ten
- kind: summary
- tag: ← all of the above
- rests on: gi.shift, hc.angular, gi.when, gi.form, gi.algebra, hp.energy

an isolated system has ten continuous symmetries, those of space and time (the Galilean group), and each has its conserved generator.

| Symmetry | Generator | What is conserved |
| --- | --- | --- |
| Shift in time | H | energy |
| Shift in space, three directions | P | momentum |
| Rotation, three axes | L | angular momentum |
| Boost, three directions | K = tP − MX | uniform motion of the centre of mass |

Their brackets (the Galilean algebra):

```math
\{L_i, L_j\} = \varepsilon_{ijk}L_k, \qquad \{P_i, L_j\} = \varepsilon_{ijk}P_k, \qquad \{K_i, L_j\} = \varepsilon_{ijk}K_k, \qquad \{H, L_i\} = 0
```

```math
\{P_i, P_j\} = 0, \qquad \{P_i, H\} = 0, \qquad \{K_i, K_j\} = 0
```

```math
\{K_i, P_j\} = -M\,\delta_{ij}, \qquad \{K_i, H\} = -P_i
```

- The first line tells how each generator turns: P, K and L are vectors, and H is a scalar. The second says that shifts commute with one another and with the motion, and boosts with one another.
- The third holds what is special to boosts. {K_i, H} = −P_i: a boost changes the energy by ε·P, and the time that K contains explicitly makes up for it, K̇ = ∂K/∂t + {K, H} = P − P = 0.
- The family is closed (← Poisson's theorem), and its members are tied to one another. A law that is the same at all times and in all inertial frames conserves H and K, hence their bracket P: it is the same at all places.
- Mass enters mechanics here, as the constant in {K_i, P_j}. Special relativity keeps the ten symmetries and changes only the brackets of K (Part II).

## The Lagrangian picture

The same law without the momenta. A path is now a curve q(t) in the space of the coordinates alone, the state is a position with a velocity, and one function L(q, q̇) takes the place of H. Nothing new is assumed: the statements of the sections above are read once more in this picture. It is the picture that carries over to relativity and to fields, where symmetries that mix space and time are seen directly in the action.

### Lagrangian
- id: lg.L
- kind: definition
- tag: definition
- rests on: hp.action

the integrand of the action in phase space, with every momentum expressed through the velocities.

```math
L(q, \dot q) = \sum_i p_i\,\dot q_i - H(q, p), \qquad p = p(q, \dot q) \;\text{ from }\; \dot q_i = \frac{\partial H}{\partial p_i}
```

- For this the first half of Hamilton's equations must be solvable for the momenta. For H = c|p|, the energy of light, it is not: the velocity fixes the direction of p and not its size.

### Action in configuration space
- id: lg.action
- kind: consequence
- tag: ⇔ the law, ← Action in phase space
- rests on: hp.action, lg.L

vary p alone in the action in phase space. The condition is q̇ᵢ = ∂H/∂pᵢ, the same relation that expresses p through q̇. With the momenta so chosen, the action depends on the path q(t) alone.

```math
S = \int_{t_0}^{t_1} L(q, \dot q)\,dt, \qquad \delta S = 0
```

q is fixed at the endpoints. The actual path makes S stationary; "least action" is the traditional name, but the stationary point need not be a minimum.

- In phase space a path had two functions to vary, q(t) and p(t). Here it has one, and the momentum follows from it.

### Euler–Lagrange equations
- id: lg.el
- kind: consequence
- tag: ← δS = 0; integrate by parts, δqᵢ = 0 at the endpoints
- rests on: lg.action

```math
\frac{d}{dt}\frac{\partial L}{\partial \dot q_i} = \frac{\partial L}{\partial q_i}
```

- One equation of second order for each coordinate, in place of two of first order. What fixes the future is now a position with a velocity, (q, q̇).
- The equations have the same form in any coordinates q: the action is a number that belongs to the path, whatever coordinates describe it.

### Momentum, force and energy
- id: lg.pf
- kind: definition
- tag: definitions, agree with the Hamiltonian p and H
- rests on: lg.el

what was half of the state is now derived from L. With the canonical momentum pᵢ and the generalized force Fᵢ the Euler–Lagrange equations read ṗᵢ = Fᵢ: they are the second half of Hamilton's equations.

```math
p_i = \frac{\partial L}{\partial \dot q_i}, \qquad F_i = \frac{\partial L}{\partial q_i} = -\frac{\partial H}{\partial q_i}, \qquad E = \sum_i p_i\,\dot q_i - L = H
```

- The energy is found from L as L was found from H.

### Total derivatives do not matter
- id: lg.total
- kind: consequence
- tag: ← δS = 0 with q fixed at the endpoints
- rests on: lg.action, lg.pf, hc.canon

adding dΛ(q, t)/dt to L changes the action only by a boundary term, so the motion is the same.

```math
L' = L + \frac{d\Lambda(q, t)}{dt} \;\Longrightarrow\; S' = S + \Lambda\Big|_{t_0}^{t_1}, \qquad \delta S' = \delta S
```

- The law fixes L only up to such a term. In the Hamiltonian picture the change is a canonical transformation: every momentum is shifted by ∂Λ/∂qᵢ and H by −∂Λ/∂t, and the coordinates stay as they are.

### Noether's theorem, Lagrangian form
- id: lg.noether
- kind: consequence
- tag: ← Euler–Lagrange + the above
- rests on: lg.el, lg.total, lg.pf, hc.noether

if a transformation δqᵢ = ε fᵢ changes L at most by a total derivative, the charge Q is conserved. Along the actual path δL = d/dt(Σ pᵢ δqᵢ), because ṗᵢ = ∂L/∂qᵢ.

```math
\delta L = \varepsilon\,\frac{d\Lambda}{dt} \quad\Longrightarrow\quad Q = \sum_i p_i\,f_i - \Lambda = \text{const}
```

A symmetry is here a change of the paths that alters the action only at its ends, and Q is the generator of the same symmetry in the Hamiltonian picture: δqᵢ = ε{qᵢ, Q}. This is the form that carries over to fields: a symmetry of the action gives a conserved current.

- Shift of qᵢ, L does not depend on qᵢ (a cyclic coordinate): fᵢ = 1, Λ = 0, so pᵢ is conserved.
- Shift in time, L does not depend on t: fᵢ = q̇ᵢ, Λ = L, so the energy E = Σ pᵢq̇ᵢ − L = H is conserved.

### A boost changes L by a total derivative
- id: gi.lag
- kind: consequence
- tag: ← Noether's theorem, Lagrangian form, with δx_a = εt
- rests on: gi.form, gi.gen, lg.noether

the form of H that relativity demands gives L = ½MẊ² + L_int, and L_int holds only relative positions and velocities, which a boost does not change. The first term does change, but by a total derivative: a boost is a symmetry although L is not the same after it.

```math
\delta L = M\,\dot{\vec X}\cdot\vec\varepsilon = \frac{d}{dt}\big(\vec\varepsilon\cdot M\vec X\big)
```

With δx_a = εt and Λ = ε·MX the charge is Σ p_a·εt − ε·MX = ε·K, the generator of boosts again.

- For one free particle L = ½mẋ², and a boost changes the action of a path only at its ends.

### Two pictures of one law
- id: lg.two
- kind: summary
- tag: ← all of the above
- rests on: lg.pf, lg.total, lg.noether, gi.lag, hc.liouville!

each row is one statement, written in the two pictures.

|  | Hamiltonian picture | Lagrangian picture |
| --- | --- | --- |
| State | a point (q, p) of phase space | a position with a velocity, (q, q̇) |
| The function | H(q, p) | L(q, q̇) = Σ pᵢq̇ᵢ − H |
| The action of a path | ∫ (Σ pᵢq̇ᵢ − H) dt, for a path q(t), p(t) | ∫ L dt, for a path q(t) |
| The law | q̇ᵢ = ∂H/∂pᵢ and ṗᵢ = −∂H/∂qᵢ: two equations of first order for each coordinate | d/dt ∂L/∂q̇ᵢ = ∂L/∂qᵢ: one equation of second order |
| Momentum and energy | p is half of the state, and H is the energy | derived from L: pᵢ = ∂L/∂q̇ᵢ and E = Σ pᵢq̇ᵢ − L |
| Symmetry | a flow that takes motions into motions; its generator F is conserved | δqᵢ = εfᵢ changes L by ε dΛ/dt; Σ pᵢfᵢ − Λ is conserved |
| Freedom of description | canonical transformations | any coordinates q; L up to a total derivative |
| Boost | generated by K = tP − MX; H changes by ε·P | L changes by the total derivative of ε·MX |
| Information | the flow conserves volume and ∮ p dq | the same, but in the variables q and p = ∂L/∂q̇: the volume of (q, q̇) is in general not conserved |

What the Lagrangian picture gives in return is one number for a whole path, the action. A symmetry that mixes time and space is seen in it directly, which is why relativity and fields are written in this picture (Part II); and in quantum mechanics the action is the phase that a path carries (Part IV).

## Special case: H = T + V

### Special case: H = T + V
- id: tv.H
- kind: special case
- rests on: gi.free
- stated: in the lead

The kinetic energy of free particles (← A free particle has H = p²/2m) plus a potential energy V that depends on the positions alone, in Cartesian coordinates. Interactions that depend on the velocities, as the magnetic force does (Part II), are not of this form.

```math
H = \sum_i \frac{p_i^{2}}{2 m_i} + V(q)
```

### Newton's second law
- id: tv.newton
- kind: consequence
- tag: ← the law applied to qᵢ and pᵢ
- rests on: tv.H, hc.eqs

the momentum is mass times velocity, and it changes at the rate of the force, which is minus the slope of V.

```math
\dot q_i = \frac{p_i}{m_i}, \qquad \dot p_i = -\frac{\partial V}{\partial q_i} = F_i \;\Longrightarrow\; m_i\,\ddot q_i = F_i
```

### L = T − V
- id: tv.L
- kind: consequence
- tag: ← L = Σ pᵢq̇ᵢ − H, with pᵢ = mᵢq̇ᵢ from the law applied to qᵢ
- rests on: tv.H, lg.L

```math
L = \sum_i \tfrac{1}{2}\, m_i \dot q_i^{2} - V(q) = T - V
```

Euler–Lagrange: pᵢ = mᵢq̇ᵢ and ∂L/∂qᵢ = −∂V/∂qᵢ, so mᵢq̈ᵢ = Fᵢ, Newton's second law again.

### Galilean invariance
- id: tv.gal
- kind: consequence
- tag: ← When K is conserved
- graph label: Galilean invariance of T + V; Newtonian gravity
- rests on: tv.newton, gi.when, gi.form

the kinetic energy passes the test of relativity, Σ m_a ∂T/∂p_a = Σ p_a = P, and V contains no momenta. So H = T + V has all the symmetries of space and time when V depends only on the distances between the particles. Newtonian gravity is of this kind: every pair of masses contributes the potential energy

```math
V_{ab} = -\,\frac{G\,m_a m_b}{|\vec x_a - \vec x_b|}
```

- T is the energy P²/2M of the motion as a whole plus the kinetic energy of the relative motion, as the form of H demands (← Form of H).
- The forces of two particles on each other are then equal and opposite, and act along the line between them.

### Reversal of motion
- id: tv.rev
- kind: consequence
- tag: ← H does not change when every momentum is reversed
- rests on: tv.H, hc.eqs, hp.flow, hc.sym

if q(t), p(t) is a motion, then q(−t), −p(−t) is a motion too: the same path, passed backwards. A film of any motion, run backwards, shows a possible motion.

```math
H(q, -p) = H(q, p)
```

Reversing t and p together changes the sign of both sides of q̇ᵢ = ∂H/∂pᵢ and of neither side of ṗᵢ = −∂H/∂qᵢ.

- This says more than the conservation of information. Every Hamiltonian flow can be run backwards, but in general the backward flow belongs to another law, that of −H (← Phase flow). Here it belongs to the same law, which therefore does not tell the past from the future.
- It is not a symmetry as defined above (← Symmetry). Reversing the momenta changes the sign of ∮ p dq and of every bracket, and it takes a motion into a motion run backwards. It is not a flow, and no conserved quantity belongs to it.
- The same holds for every H that is even in the momenta.

### Kinetic energy is a metric
- id: tv.metric
- kind: consequence
- tag: ← L = T in arbitrary coordinates; indices up, summed
- rests on: tv.L, lg.el

in polar, spherical or any other coordinates, T is a quadratic form in the velocities, and its coefficients g_ij(q) are the metric. The Euler–Lagrange equations for free motion are the geodesic equation. The Γ terms are the apparent forces of the coordinates (the centrifugal r φ̇² in polar coordinates); in general relativity gravity itself becomes such a term.

```math
L = \tfrac12\,m\,g_{ij}(q)\,\dot q^i\dot q^j \;\Longrightarrow\; \ddot q^i + \Gamma^i_{jk}\,\dot q^j\dot q^k = 0, \qquad \Gamma^i_{jk} = \tfrac12\,g^{il}\big(\partial_j g_{lk} + \partial_k g_{lj} - \partial_l g_{jk}\big)
```

### Small oscillations
- id: tv.osc
- kind: consequence
- tag: ← Taylor expansion of V near a minimum; masses scaled to equal m
- rests on: tv.H, hc.eqs

V becomes quadratic, and a rotation of coordinates to the eigenvectors of V_ij = ∂²V/∂qᵢ∂q_j (normal modes) splits the motion into independent harmonic oscillators; ω_k² are the eigenvalues of V_ij/m. Each one is a rotation in its own phase-space plane with frequency ω_k.

```math
H \approx \sum_i \frac{p_i^2}{2m} + \frac12\sum_{i,j} V_{ij}\,q_i q_j = \sum_k \Big(\frac{P_k^2}{2m} + \frac{m\,\omega_k^2 Q_k^2}{2}\Big), \qquad Q_k(t) = A_k\cos(\omega_k t + \phi_k)
```

Example: a chain of N masses on springs. Its normal modes are standing waves, and as N → ∞ the chain becomes a field obeying the wave equation. A field is a system of infinitely many oscillators.

### Free particle
- id: hj.free
- kind: consequence
- tag: ← Conserved energy, V = 0, one coordinate
- graph label: Free particle: S = px − Et
- rests on: hj.energy, tv.H

a solution is W = px. In quantum mechanics S/ħ becomes the phase of a plane wave.

```math
S = p\,x - \frac{p^2}{2m}\,t
```

- With any V, in Cartesian coordinates, mẋ = p = ∇S: the velocity is along the gradient of S, and the trajectories cross the fronts S = const at right angles. Mechanics looks like the geometric optics of a wave whose fronts are S = const; quantum mechanics supplies the wave.
