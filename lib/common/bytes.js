"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.fmtBytes = fmtBytes;
const UNITS = ['B', 'KB', 'MB', 'GB', 'TB'];
/** `1536` → `1.5 KB`. Moves to the next unit at 1024 (1024 KB is `1 MB`). TB is the largest unit. */
function fmtBytes(bytes) {
    let n = Math.max(0, bytes);
    let i = 0;
    while (n >= 1024 && i < UNITS.length - 1) {
        n /= 1024;
        i++;
    }
    // Two decimals, without a useless trailing zero. Bytes are whole numbers.
    return `${i === 0 ? Math.round(n) : Number(n.toFixed(2))} ${UNITS[i]}`;
}
