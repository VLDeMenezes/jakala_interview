import type { ApiClient } from "./api-client";

export function createRestApiClient(baseUrl: string): ApiClient {
  return {
    async get<T>(path: string): Promise<T> {
      const response = await fetch(`${baseUrl}${path}`, {
        headers: { Accept: "application/json" },
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(`API request failed with status ${response.status}`);
      }

      return response.json() as Promise<T>;
    },
  };
}
