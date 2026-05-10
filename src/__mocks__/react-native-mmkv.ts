export class MMKV {
  private store: Record<string, string | boolean | number> = {};

  getString(key: string): string | undefined {
    const v = this.store[key];
    return typeof v === 'string' ? v : undefined;
  }
  set(key: string, value: string | boolean | number): void {
    this.store[key] = value;
  }
  getBoolean(key: string): boolean | undefined {
    const v = this.store[key];
    return typeof v === 'boolean' ? v : undefined;
  }
  delete(key: string): void {
    delete this.store[key];
  }
  clearAll(): void {
    this.store = {};
  }
}
