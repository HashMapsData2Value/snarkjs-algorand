import RNFS from "@dr.pogodin/react-native-fs";

function base64ToUint8Array(base64: string): Uint8Array {
  // Prefer atob when available (Hermes often provides it).
  const atobImpl = (globalThis as any).atob as undefined | ((s: string) => string);
  if (atobImpl) {
    const binary = atobImpl(base64);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
    return out;
  }

  // Minimal base64 decoder fallback.
  const chars =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
  const lookup = new Uint8Array(256);
  lookup.fill(255);
  for (let i = 0; i < chars.length; i++) lookup[chars.charCodeAt(i)] = i;

  const clean = base64.replace(/=+$/g, "");
  const len = clean.length;
  const outLen = Math.floor((len * 3) / 4);
  const out = new Uint8Array(outLen);

  let outIndex = 0;
  let i = 0;
  while (i < len) {
    const c1 = lookup[clean.charCodeAt(i++)];
    const c2 = lookup[clean.charCodeAt(i++)];
    const c3 = i < len ? lookup[clean.charCodeAt(i++)] : 64;
    const c4 = i < len ? lookup[clean.charCodeAt(i++)] : 64;

    const triple = (c1 << 18) | (c2 << 12) | ((c3 & 63) << 6) | (c4 & 63);
    if (outIndex < outLen) out[outIndex++] = (triple >> 16) & 255;
    if (outIndex < outLen && c3 !== 64) out[outIndex++] = (triple >> 8) & 255;
    if (outIndex < outLen && c4 !== 64) out[outIndex++] = triple & 255;
  }

  return out;
}

export const fsImpl = {
  readFile: (path: string, encoding = "utf8") =>
    RNFS.readFile(path, encoding),

  readFileBytes: async (path: string): Promise<Uint8Array> => {
    const base64 = await RNFS.readFile(path, "base64");
    return base64ToUint8Array(base64);
  },

  writeFile: (path: string, data: string, encoding = "utf8") =>
    RNFS.writeFile(path, data, encoding),

  readdir: (path: string) => RNFS.readDir(path).then((files: Array<{ name: string }>) => files.map((f) => f.name)),
};