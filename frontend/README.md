# PhysiVision AI

AI-Powered Physics Visualization System that transforms natural language physics problems into interactive simulations with real-time parameter controls, graphs, and step-by-step explanations.

## Features

- **Natural Language Input**: Describe physics problems in plain English
- **Automatic Scenario Detection**: Identifies Projectile Motion, SUVAT Kinematics, or Newton's Laws
- **Interactive Simulations**: Real-time HTML5 Canvas visualizations
- **Parameter Controls**: Adjust values with sliders and see instant updates
- **Motion Graphs**: Position, velocity, and acceleration charts synchronized with simulation
- **Step-by-Step Explanations**: Detailed physics calculations with equations
- **What-If Scenarios**: Quick parameter modifications with natural language

## Supported Physics Domains

### 1. Projectile Motion
Simulates objects launched at an angle with gravity.

**Parameters:**
- Initial velocity (m/s)
- Launch angle (degrees)
- Initial height (m)
- Gravity (m/s²)

**Example Problem:**
> "A ball is thrown with an initial velocity of 25 m/s at an angle of 60 degrees above the horizontal. Calculate the maximum height and range."

### 2. SUVAT Kinematics
Constant acceleration motion in one dimension.

**Parameters:**
- Initial velocity (u)
- Final velocity (v)
- Acceleration (a)
- Time (t)
- Displacement (s)

**Example Problem:**
> "A car accelerates from rest at 3 m/s² for 8 seconds. What is the final velocity and displacement?"

### 3. Newton's Laws
Force, mass, and acceleration relationships.

**Parameters:**
- Mass (kg)
- Applied force (N)
- Friction coefficient (optional)
- Initial velocity (optional)

**Example Problem:**
> "A 20 kg box is pushed with 100 N of force. The coefficient of friction is 0.3. Find the acceleration."

## Local Development

### Prerequisites
- Node.js 18+
- dfx (Internet Computer SDK)

### Setup

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Start the local Internet Computer replica:**
   ```bash
   dfx start --background
   ```

3. **Deploy the backend canister:**
   ```bash
   dfx deploy backend
   ```

4. **Generate TypeScript bindings:**
   ```bash
   dfx generate backend
   ```

5. **Start the development server:**
   ```bash
   npm run start
   ```

6. **Open your browser:**
   Navigate to `http://localhost:3000`

### Build for Production

