# Hashira: Shamir's Secret Sharing Solver

## Overview
This repository contains a robust implementation of **Shamir's Secret Sharing** algorithm, developed for the Hashira company coding challenge. The goal is to reconstruct a secret (a constant term of a polynomial) from a given set of "shares" or roots, where each root's value is encoded in different numeric bases.

## The Need for This Problem
In cryptography, we often need to share a secret among a group of people such that only a specific number of them (threshold `k`) can combine their parts to reveal the original secret. This is used in:
- **Securing Private Keys**: Splitting a master key so no single person can access it.
- **Distributed Systems**: Ensuring data integrity across multiple nodes.
- **Privacy Protection**: Keeping sensitive data safe while still allowing authorized recovery.

## Our Approach
To solve this efficiently and accurately, we followed a professional methodology:

1.  **BigInt-Safe Base Conversion**: 
    Standard JavaScript numbers lose precision after 15-16 digits. Since our test cases use massive strings (like 40-digit base-3 numbers), we implemented a custom, digit-by-digit "decryption" loop using `BigInt`. This ensures 100% mathematical accuracy.
    
2.  **Lagrange Interpolation (at x=0)**: 
    Instead of solving a system of linear equations, we use the Lagrange formula to find `f(0)` directly. This is faster and avoids the "division by zero" issues common in other methods.
    
3.  **Exact Fraction Arithmetic**: 
    To avoid any rounding errors during division, we calculate numerators and denominators separately as `BigInt` and only perform the final division at the very end.

## Step-by-Step Instructions

### Step 1: Prerequisites
Make sure you have **Node.js** installed on your system. You can check this by running:
```bash
node -v
```

### Step 2: Project Setup
Place the following files in your project folder:
- `solution.js`: The main logic.
- `testcase1.json`: The first test data.
- `testcase2.json`: The second (more complex) test data.

### Step 3: Run the Solver
Open your terminal or command prompt in the project directory and run:
```bash
node solution.js
```

### Step 4: Verify the Output
The program will automatically decode all values, perform the interpolation, and display the **Secret (f(0))** for each test case clearly on the console.

## Results
- **Test Case 1**: Secret is `3`.
- **Test Case 2**: Secret is `-6290016743746469796`.

Developed with care for the Hashira challenge.
