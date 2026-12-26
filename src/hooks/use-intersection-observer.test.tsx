import { render } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { useIntersectionObserver } from "./use-intersection-observer";

function TestSentinel({ onIntersect }: { onIntersect: () => void }) {
  const ref = useIntersectionObserver<HTMLDivElement>({ onIntersect });
  return <div ref={ref} data-testid="sentinel" />;
}

describe("useIntersectionObserver", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("invokes onIntersect when element becomes intersecting and disconnects on unmount", () => {
    let capturedCallback: IntersectionObserverCallback | null = null;
    const observeMock = vi.fn();
    const disconnectMock = vi.fn();

    class MockIntersectionObserver {
      constructor(callback: IntersectionObserverCallback) {
        capturedCallback = callback;
      }
      observe = observeMock;
      disconnect = disconnectMock;
      unobserve = vi.fn();
      takeRecords = () => [];
      root = null;
      rootMargin = "";
      thresholds = [];
    }

    vi.stubGlobal("IntersectionObserver", MockIntersectionObserver);

    const onIntersect = vi.fn();
    const { unmount } = render(<TestSentinel onIntersect={onIntersect} />);

    expect(observeMock).toHaveBeenCalledTimes(1);
    expect(capturedCallback).not.toBeNull();

    capturedCallback!(
      [{ isIntersecting: true } as IntersectionObserverEntry],
      {} as IntersectionObserver
    );
    expect(onIntersect).toHaveBeenCalledTimes(1);

    unmount();
    expect(disconnectMock).toHaveBeenCalledTimes(1);
  });
});
