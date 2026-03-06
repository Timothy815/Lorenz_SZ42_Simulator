# Lorenz SZ42 Simulator

A browser-based simulation of the Lorenz SZ40/42 cipher machine (codenamed "Tunny") used by the German High Command during WWII for strategic communications.

## Features

- 12-wheel configuration: 5 Chi, 2 Mu (motor), 5 Psi wheels
- Authentic irregular stepping mechanics (Psi wheels controlled by Mu motors)
- ITA2 Baudot code encoding
- XOR (Vernam cipher) encryption/decryption
- Configurable wheel start positions
- Randomize and reset controls

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies: `npm install`
2. Run the app: `npm run dev`
