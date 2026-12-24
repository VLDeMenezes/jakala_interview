import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useDebounce } from "./use-debounce";

describe("useDebounce", () => {
  afterEach(() => vi.useRealTimers());

  it("publishes the latest value after the requested delay", () => {
    vi.useFakeTimers();
    const { result, rerender } = renderHook(({ value }) => useDebounce(value, 300), {
      initialProps: { value: "rosa" },
    });

    rerender({ value: "tulipán" });
    expect(result.current).toBe("rosa");

    act(() => vi.advanceTimersByTime(299));
    expect(result.current).toBe("rosa");

    act(() => vi.advanceTimersByTime(1));
    expect(result.current).toBe("tulipán");
  });
});
