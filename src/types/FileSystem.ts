export interface FileSystem {
  readFile(path: string, encoding?: string): Promise<string>;
  writeFile?(path: string, data: string, encoding?: string): Promise<void>;
}