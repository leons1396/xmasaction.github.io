import type { RlCode } from './strg';

const SL_U = 'xm26::u$r_s1';
const SL_S = 'xm26::snt#r9';

const MK_X: readonly number[] = [
  0x5a, 0xc3, 0x19, 0xe7, 0x42, 0x8d, 0xb1, 0x0f,
  0x73, 0xa6, 0x2e, 0xd4, 0x91, 0x3b, 0x6c, 0xf8,
];

const K_U_A: readonly number[] = [
  0xf3, 0x98, 0xe5, 0x58, 0x27, 0xe8, 0xcb, 0x42,
  0xe7, 0x7e, 0x3f, 0x8a, 0x60, 0x11, 0x51, 0x46,
];
const K_U_B: readonly number[] = [
  0xa0, 0x0a, 0x0a, 0x0d, 0x75, 0x15, 0x1d, 0x7b,
  0x06, 0xec, 0x8f, 0x93, 0xa1, 0x52, 0x45, 0xa7,
];
const K_S_A: readonly number[] = [
  0x5c, 0x66, 0x0a, 0x6d, 0xaf, 0xc9, 0xdc, 0x79,
  0xd2, 0x1d, 0xba, 0xe7, 0x28, 0xb9, 0x43, 0x10,
];
const K_S_B: readonly number[] = [
  0xad, 0xad, 0xc4, 0x89, 0x7e, 0x86, 0xf5, 0xe4,
  0xeb, 0x3b, 0xbc, 0x96, 0x2d, 0x48, 0x96, 0x0a,
];

const K_INIT: readonly number[] = [
  0x6b, 0x6a, 0x22, 0x2e, 0x3f, 0x26, 0x2c, 0x11,
  0x37, 0x23, 0x24, 0x3f, 0x28, 0x24, 0x2c, 0x1e,
  0x73, 0x7a, 0x33, 0x3c, 0x29, 0x3a, 0x3d, 0x05,
  0x24, 0x36, 0x2f, 0x3c, 0x39, 0x31, 0x3b, 0x1d,
  0x78, 0x75, 0x30, 0x2d, 0x3b, 0x31, 0x38, 0x19,
  0x39, 0x2b, 0x3d, 0x2f, 0x3a, 0x25, 0x3e, 0x0a,
  0x7f, 0x74, 0x38, 0x32, 0x28, 0x2b, 0x2b, 0x15,
  0x2b, 0x2e, 0x25, 0x28, 0x24, 0x3e, 0x29, 0x13,
];

const SHA_K: readonly number[] = [
  0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
  0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
  0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
  0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
  0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
  0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
  0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
  0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
];

function rotr(n: number, c: number): number {
  return (n >>> c) | (n << (32 - c));
}

function fbDgt(bytes: Uint8Array): Uint8Array {
  const h = new Uint32Array([
    0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
    0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
  ]);
  const bitLen = bytes.length * 8;
  const padLen = ((bytes.length + 9 + 63) >> 6) << 6;
  const padded = new Uint8Array(padLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;
  const view = new DataView(padded.buffer);
  view.setUint32(padLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(padLen - 4, bitLen >>> 0, false);

  const w = new Uint32Array(64);
  for (let off = 0; off < padLen; off += 64) {
    for (let i = 0; i < 16; i++) {
      w[i] = view.getUint32(off + i * 4, false);
    }
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) >>> 0;
    }

    let a = h[0];
    let b = h[1];
    let c = h[2];
    let d = h[3];
    let e = h[4];
    let f = h[5];
    let g = h[6];
    let hh = h[7];

    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (hh + S1 + ch + SHA_K[i] + w[i]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + maj) >>> 0;

      hh = g;
      g = f;
      f = e;
      e = (d + t1) >>> 0;
      d = c;
      c = b;
      b = a;
      a = (t1 + t2) >>> 0;
    }

    h[0] = (h[0] + a) >>> 0;
    h[1] = (h[1] + b) >>> 0;
    h[2] = (h[2] + c) >>> 0;
    h[3] = (h[3] + d) >>> 0;
    h[4] = (h[4] + e) >>> 0;
    h[5] = (h[5] + f) >>> 0;
    h[6] = (h[6] + g) >>> 0;
    h[7] = (h[7] + hh) >>> 0;
  }

  const out = new Uint8Array(32);
  const ov = new DataView(out.buffer);
  for (let i = 0; i < 8; i++) {
    ov.setUint32(i * 4, h[i], false);
  }
  return out;
}

async function dgt(raw: string): Promise<Uint8Array> {
  const bytes = new TextEncoder().encode(raw);
  if (typeof window !== 'undefined' && window.crypto?.subtle) {
    const ab = await window.crypto.subtle.digest('SHA-256', bytes);
    return new Uint8Array(ab);
  }
  return fbDgt(bytes);
}

function unmk(a: readonly number[], b: readonly number[]): Uint8Array | null {
  if (a.length !== 16 || b.length !== 16) return null;
  const out = new Uint8Array(32);
  for (let i = 0; i < 16; i++) {
    out[i] = a[i] ^ MK_X[i];
    out[16 + i] = b[i] ^ MK_X[i];
  }
  return out;
}

function cmpB(x: Uint8Array, y: Uint8Array): boolean {
  if (x.length !== y.length) return false;
  let df = 0;
  for (let i = 0; i < x.length; i++) {
    df |= x[i] ^ y[i];
  }
  return df === 0;
}

export function isRdy(): boolean {
  return K_U_A.length === 16 && K_U_B.length === 16 && K_S_A.length === 16 && K_S_B.length === 16;
}

export function gtHnt(): number {
  return K_INIT.length;
}

export async function vrfTk(inp: string): Promise<RlCode | null> {
  const tr = inp.trim();
  if (!tr) return null;

  const tS = unmk(K_S_A, K_S_B);
  if (tS) {
    const dS = await dgt(`${SL_S}::${tr}`);
    if (cmpB(dS, tS)) return 'SNT';
  }

  const tU = unmk(K_U_A, K_U_B);
  if (tU) {
    const dU = await dgt(`${SL_U}::${tr}`);
    if (cmpB(dU, tU)) return 'USR';
  }

  return null;
}
