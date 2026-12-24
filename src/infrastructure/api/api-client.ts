export interface ApiClient {
  get<T>(path: string): Promise<T>;
}
