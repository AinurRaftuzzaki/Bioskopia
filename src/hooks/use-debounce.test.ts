import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useDebounce } from "./use-debounce";

describe("useDebounce", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("delays updating value until after specified delay", () => {
    vi.useFakeTimers();

    const { result, rerender } = renderHook(({ value }) => useDebounce(value, 300), {
      initialProps: { value: "inc" },
    });

    expect(result.current).toBe("inc");

    rerender({ value: "inception" });
    expect(result.current).toBe("inc");

    act(() => {
      vi.advanceTimersByTime(299);
    });
    expect(result.current).toBe("inc");

    act(() => {
      vi.advanceTimersByTime(1);
    });
    expect(result.current).toBe("inception");
  });
});
