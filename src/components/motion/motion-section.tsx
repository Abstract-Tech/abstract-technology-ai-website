import {
  useEffect,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
} from "react";

export type MotionAnimation =
  "fade" | "rise" | "slide-left" | "slide-right" | "scale";

type MotionSectionProps = ComponentPropsWithoutRef<"section"> & {
  animation?: MotionAnimation;
};

// Fades the content in the first time it scrolls into view; the styles are in styles.css.
export function MotionSection({
  children,
  animation = "rise",
  ...props
}: MotionSectionProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01 },
    );
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <section {...props}>
      <div
        ref={ref}
        className="scroll-reveal"
        data-animation={animation}
        data-shown={shown || undefined}
      >
        {children}
      </div>
    </section>
  );
}
