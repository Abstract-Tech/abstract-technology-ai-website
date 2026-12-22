// @vitest-environment jsdom
import { act, cleanup, fireEvent, render } from "@testing-library/react";
import { afterEach, expect, test, vi } from "vitest";

import { FaqBlock } from "@/components/blocks/faq";
import { MotionSection } from "@/components/motion/motion-section";
import { Button } from "@/components/ui/button";
import { pageHead } from "@/lib/seo";

let scrollIntoView: () => void = () => {};
vi.stubGlobal(
  "IntersectionObserver",
  class {
    constructor(callback: (entries: { isIntersecting: boolean }[]) => void) {
      scrollIntoView = () => callback([{ isIntersecting: true }]);
    }
    observe() {}
    disconnect() {}
  },
);
afterEach(cleanup);

test("a section is revealed once it scrolls into view", () => {
  const { getByText } = render(<MotionSection>content</MotionSection>);
  const wrapper = getByText("content");
  expect(wrapper.hasAttribute("data-shown")).toBe(false);
  act(() => scrollIntoView());
  expect(wrapper.hasAttribute("data-shown")).toBe(true);
});

test("a FAQ answer opens and closes", () => {
  const items = [{ question: "Why?", answer: "First.\n\nSecond." }];
  const { getByRole, getByText } = render(
    <FaqBlock title="Questions" items={items} />,
  );
  const button = getByRole("button", { name: /Why\?/ });
  const panel = () => getByText("First.").closest(".grid")!;

  expect(button.getAttribute("aria-expanded")).toBe("false");
  expect(panel().className).toContain("invisible");
  fireEvent.click(button);
  expect(button.getAttribute("aria-expanded")).toBe("true");
  expect(panel().className).not.toContain("invisible");
  expect(getByText("Second.")).toBeTruthy();
  fireEvent.click(button);
  expect(panel().className).toContain("invisible");
});

test("a button with asChild renders its child", () => {
  const { getByRole } = render(
    <Button asChild>
      <a href="/demo">Demo</a>
    </Button>,
  );
  expect(getByRole("link").className).toContain("inline-flex");
});

test("page head uses absolute URLs without a trailing slash", () => {
  expect(pageHead("/").links[0]!.href).toBe("https://abstract-technology.ai");
  expect(pageHead("/ai-studio").links[0]!.href).toBe(
    "https://abstract-technology.ai/ai-studio",
  );
});
