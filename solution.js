'use strict';

const fs = require('fs');
const path = require('path');

// Convert base-encoded string to BigInt (decryption)
function decrypt(base, value) {
    const baseN = BigInt(parseInt(base, 10));
    let result = 0n;
    for (const ch of value.toLowerCase()) {
        const digit = ch >= '0' && ch <= '9'
            ? BigInt(ch.charCodeAt(0) - 48)   // '0'–'9'
            : BigInt(ch.charCodeAt(0) - 87);  // 'a'–'z' → 10–35
        result = result * baseN + digit;
    }
    console.log(`  decrypt "${value}" (base ${base}) → ${result}`);
    return result;
}

// Read JSON and return decoded (x, y) points
function parseRoots(data) {
    const { n, k } = data.keys;
    const points = [];

    for (const key of Object.keys(data)) {
        if (key === 'keys') continue;
        const x = BigInt(key);
        const y = decrypt(data[key].base, data[key].value);
        points.push({ x, y });
    }

    // Sort by x
    points.sort((a, b) => (a.x < b.x ? -1 : a.x > b.x ? 1 : 0));
    return { n, k, points };
}

// GCD helper for fraction simplification
function gcd(a, b) {
    a = a < 0n ? -a : a;
    b = b < 0n ? -b : b;
    while (b !== 0n) [a, b] = [b, a % b];
    return a;
}

// Lagrange interpolation at x = 0 using first k points
function lagrangeSecret(points, k) {
    const pts = points.slice(0, k);
    let sNum = 0n, sDen = 1n;

    for (let i = 0; i < pts.length; i++) {
        let num = pts[i].y, den = 1n;

        for (let j = 0; j < pts.length; j++) {
            if (i === j) continue;
            num *= -pts[j].x;              // (0 - xj)
            den *= (pts[i].x - pts[j].x); // (xi - xj)
        }

        // Add num/den to running fraction sNum/sDen
        sNum = sNum * den + num * sDen;
        sDen = sDen * den;

        // Simplify
        const g = gcd(sNum < 0n ? -sNum : sNum, sDen < 0n ? -sDen : sDen);
        sNum /= g; sDen /= g;
        if (sDen < 0n) { sNum = -sNum; sDen = -sDen; }
    }

    if (sNum % sDen !== 0n) throw new Error(`Non-integer result: ${sNum}/${sDen}`);
    return sNum / sDen;
}

// Solve one test case from a JSON file
function solve(jsonPath) {
    console.log(`\n${'='.repeat(55)}`);
    console.log(` File: ${jsonPath}`);
    console.log('='.repeat(55));

    const data = JSON.parse(fs.readFileSync(jsonPath, 'utf-8'));
    console.log(`\n n=${data.keys.n}, k=${data.keys.k}, degree=${data.keys.k - 1}\n`);

    const { k, points } = parseRoots(data);

    console.log('\n Points:');
    points.forEach(p => console.log(`   x=${p.x}, y=${p.y}`));

    const secret = lagrangeSecret(points, k);
    console.log(`\n${'─'.repeat(55)}`);
    console.log(` ✅ Secret (f(0) = c) = ${secret}`);
    console.log('─'.repeat(55));
    return secret;
}

// Run all test cases
['testcase1.json', 'testcase2.json'].forEach(tc => {
    const p = path.join(__dirname, tc);
    if (fs.existsSync(p)) solve(p);
    else console.log(`\n[SKIP] ${tc} not found`);
});
