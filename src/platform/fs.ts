import { readFile, writeFile, readdir } from "fs/promises";

function toUint8Array(data: Uint8Array): Uint8Array {
  return data;
}

export const fsImpl = {
  readFile: (path: string, encoding = "utf8") =>
    readFile(path, encoding as any) as Promise<string>,
  readFileBytes: async (path: string): Promise<Uint8Array> => {
    const data = (await readFile(path)) as unknown as Uint8Array;
    return toUint8Array(data);
  },
  writeFile: (path: string, data: string, encoding = "utf8") =>
    writeFile(path, data, encoding as any) as Promise<void>,
  readdir: (path: string) => readdir(path) as Promise<string[]>,
};