# 🔐 Shamir's Secret Sharing — Hashira Challenge

This repository contains the JavaScript solution for the **Hashira Company Coding Challenge**, which is based on **Shamir's Secret Sharing** — a well-known cryptographic algorithm.

---

## 📌 What is the Problem?

You are given **n** points on a secret polynomial. Each point has:
- An **x value** (the key in the JSON)
- A **y value** that is *encoded (encrypted) in a non-decimal base* like base 2, base 8, base 16, etc.

Your task is to:
1. **Decrypt** each y value (convert it from its given base to a decimal number)
2. Use at least **k** of those points to **reconstruct the polynomial**
3. Find the **constant term `c = f(0)`** — that is the hidden **secret**

---

## 🧠 Why Do We Need This?

### Real-World Use Case
Shamir's Secret Sharing is used in cybersecurity to protect sensitive data like:
- 🔑 **Cryptographic private keys** (wallets, certificates)
- 🏦 **Bank vaults and nuclear codes** — where no single person should have full access
- 🌐 **Distributed systems** — where a threshold of servers must agree to unlock a secret

The idea is: *split the secret into parts, require a minimum number of parts to reconstruct it.*

---

## 📥 Input Format

The input is a JSON file with this structure:

```json
{
  "keys": {
    "n": 4,
    "k": 3
  },
  "1": { "base": "10", "value": "4"   },
  "2": { "base": "2",  "value": "111" },
  "3": { "base": "10", "value": "12"  },
  "6": { "base": "4",  "value": "213" }
}
```

| Field | Meaning |
|-------|---------|
| `n`   | Total number of roots (points) given |
| `k`   | Minimum roots needed to find the secret (degree = k − 1) |
| Key (e.g. `"2"`) | The **x value** of that point |
| `base` | The number system in which y is stored |
| `value` | The **encrypted y value** in that base |

---

## 🔐 Encryption & Decryption

| Term | What it means here |
|------|--------------------|
| **Encryption** | Storing the y value in a non-standard base (base 2, 8, 16, etc.) |
| **Decryption** | Converting it back to a normal decimal integer |

**Example:**
```
value = "111", base = 2
Decrypt → 1×4 + 1×2 + 1×1 = 7
```

In code:
```js
for (const ch of value.toLowerCase()) {
  digit = (ch is letter) ? charCode - 87 : charCode - 48;
  result = result * base + digit;
}
```

> ⚠️ We use **BigInt** (not regular numbers) because the values can be extremely large (20+ digit numbers), and JavaScript's normal `Number` type would lose precision.

---

## 📐 Approach — Lagrange Interpolation

Once all points are decoded, we use **Lagrange Interpolation** to find `f(0)` without needing to solve for all polynomial coefficients.

### Formula:

$$f(0) = \sum_{i} y_i \prod_{j \ne i} \frac{-x_j}{x_i - x_j}$$

### Step-by-Step Example

Using points (1, 4), (2, 7), (3, 12):

| Term | Calculation | Value |
|------|------------|-------|
| i=1 | 4 × [(0−2)(0−3)] / [(1−2)(1−3)] = 4 × 6/2 | 12 |
| i=2 | 7 × [(0−1)(0−3)] / [(2−1)(2−3)] = 7 × 3/−1 | −21 |
| i=3 | 12 × [(0−1)(0−2)] / [(3−1)(3−2)] = 12 × 2/2 | 12 |
| **Sum** | 12 − 21 + 12 | **= 3 ✅** |

The polynomial `f(x) = x² + 3`, so `f(0) = 3` (the secret).

---

## 🗂️ Project Structure

```
Hashira/
├── solution.js       ← Main solver (JavaScript)
├── testcase1.json    ← Test case 1: n=4, k=3  → Secret = 3
├── testcase2.json    ← Test case 2: n=10, k=7 → Secret = -6290016743746469796
└── README.md         ← This file
```

---

## ▶️ How to Run

### Prerequisites
- [Node.js](https://nodejs.org/) — any modern version (v14+)
- No external packages required

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/sanjay1882/Hashira.git
cd Hashira

# 2. Run the solution
node solution.js
```

### Expected Output

```
=======================================================
 File: testcase1.json
=======================================================

 n=4, k=3, degree=2

  decrypt "4" (base 10) → 4
  decrypt "111" (base 2) → 7
  decrypt "12" (base 10) → 12
  decrypt "213" (base 4) → 39

 Points:
   x=1, y=4
   x=2, y=7
   x=3, y=12
   x=6, y=39

─────────────────────────────────────────────────────
 ✅ Secret (f(0) = c) = 3
─────────────────────────────────────────────────────
```

---

## 💡 Key Concepts Used

| Concept | Where Used |
|---------|-----------|
| **Base Conversion** | Decrypting y values from their given base to decimal |
| **BigInt Arithmetic** | Handling very large numbers precisely |
| **Lagrange Interpolation** | Reconstructing f(0) from k points |
| **Fraction Simplification (GCD)** | Keeping intermediate results exact |
| **Shamir's Secret Sharing** | The overall cryptographic scheme |

---

## 📊 Test Case Results

| Test Case | n | k | Polynomial Degree | Secret |
|-----------|---|---|-------------------|--------|
| testcase1.json | 4 | 3 | 2 | **3** |
| testcase2.json | 10 | 7 | 6 | **-6290016743746469796** |

---

## 👨‍💻 Author

**Sanjay** — Hashira Company Coding Challenge, Hyderabad  
GitHub: [@sanjay1882](https://github.com/sanjay1882)

---

> *"A secret divided is still a secret — as long as not enough shares meet."*  
> — Adi Shamir, 1979
