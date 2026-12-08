import {
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
  useEffect,
  useRef,
} from "react";
import gsap from "gsap";

interface BaseProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

type AnchorProps = BaseProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

type ButtonProps = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

export type MagneticButtonProps = AnchorProps | ButtonProps;

export default function MagneticButton({
  children,
  className = "",
  strength = 0.22,
  ...rest
}: MagneticButtonProps) {
  const elementRef = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const canHover = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!canHover || reducedMotion) return;

    const xTo = gsap.quickTo(el, "x", {
      duration: 0.45,
      ease: "power3.out",
    });
    const yTo = gsap.quickTo(el, "y", {
      duration: 0.45,
      ease: "power3.out",
    });

    const handleMouseMove = (e: Event) => {
      const mouseEvent = e as MouseEvent;
      const rect = el.getBoundingClientRect();
      const offsetX =
        (mouseEvent.clientX - (rect.left + rect.width / 2)) * strength;
      const offsetY =
        (mouseEvent.clientY - (rect.top + rect.height / 2)) * strength;

      xTo(Math.max(-10, Math.min(10, offsetX)));
      yTo(Math.max(-10, Math.min(10, offsetY)));
    };

    const handleMouseLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener("mousemove", handleMouseMove);
    el.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      el.removeEventListener("mousemove", handleMouseMove);
      el.removeEventListener("mouseleave", handleMouseLeave);
      gsap.set(el, { x: 0, y: 0 });
    };
  }, [strength]);

  const sharedClasses = `inline-flex items-center justify-center transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-[#D4AF37] focus-visible:outline-offset-4 ${className}`;

  if ("href" in rest && rest.href !== undefined) {
    const { href, ...anchorProps } = rest as AnchorProps;
    return (
      <a
        ref={(node) => {
          elementRef.current = node;
        }}
        href={href}
        className={sharedClasses}
        {...anchorProps}
      >
        {children}
      </a>
    );
  }

  const buttonProps = rest as ButtonProps;
  return (
    <button
      ref={(node) => {
        elementRef.current = node;
      }}
      type={buttonProps.type ?? "button"}
      className={sharedClasses}
      {...buttonProps}
    >
      {children}
    </button>
  );
}
