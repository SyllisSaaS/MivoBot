import { promises as fs } from "fs";
import { dirname } from "path";

export class StateStore {
  private data: Record<string, any> = {};
  private filepath: string;

  constructor(filepath: string) {
    this.filepath = filepath;
  }

  public async init() {
    await this.load();
  }

  public get<T = any>(key: string) {
    return key.split(".").reduce((obj, part) => (obj && typeof obj === "object" ? obj[part] : undefined), this.data) as T;
  }

  public async set(key: string, value: any) {
    const parts = key.split(".");
    let cursor = this.data;
    for (let i = 0; i < parts.length - 1; i++) {
      const part = parts[i];
      if (typeof cursor[part] !== "object" || cursor[part] === null) {
        cursor[part] = {};
      }
      cursor = cursor[part];
    }
    cursor[parts[parts.length - 1]] = value;
    await this.save();
  }

  public async delete(key: string) {
    const parts = key.split(".");
    let cursor = this.data;
    for (let i = 0; i < parts.length - 1; i++) {
      const part = parts[i];
      if (!cursor[part] || typeof cursor[part] !== "object") return;
      cursor = cursor[part];
    }
    delete cursor[parts[parts.length - 1]];
    await this.save();
  }

  private async load() {
    try {
      const raw = await fs.readFile(this.filepath, "utf8");
      this.data = JSON.parse(raw);
    } catch (error) {
      this.data = {};
    }
  }

  private async save() {
    await fs.mkdir(dirname(this.filepath), { recursive: true });
    await fs.writeFile(this.filepath, JSON.stringify(this.data, null, 2), "utf8");
  }
}
