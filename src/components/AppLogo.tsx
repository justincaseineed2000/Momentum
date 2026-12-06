import { cn } from "@/lib/utils";

export type LogoId = "paw" | "cat" | "monogram" | "spark" | "orbit" | "book" | "flame" | "compass";

export interface LogoOption {
  id: LogoId;
  label: string;
}

export const LOGO_OPTIONS: LogoOption[] = [
  { id: "paw", label: "Cat Paw" },
  { id: "cat", label: "Cat Face" },
  { id: "monogram", label: "Monogram" },
  { id: "spark", label: "Spark" },
  { id: "orbit", label: "Orbit" },
  { id: "book", label: "Book" },
  { id: "flame", label: "Flame" },
  { id: "compass", label: "Compass" },
];

interface AppLogoProps {
  size?: "sm" | "lg";
  logo?: LogoId;
  className?: string;
}

export function AppLogo({ size = "sm", logo = "paw", className }: AppLogoProps) {
  const box = size === "lg" ? "h-11 w-11" : "h-7 w-7";
  const icon = size === "lg" ? "h-6 w-6" : "h-4 w-4";

  return (
    <span
      className={cn(
        "flex shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm",
        box,
        className
      )}
      aria-hidden="true"
    >
      {logo === "paw" && (
        <svg viewBox="0 0 24 24" className={icon} fill="currentColor">
          <ellipse cx="7.2" cy="8.4" rx="2.1" ry="2.7" transform="rotate(-18 7.2 8.4)" />
          <ellipse cx="11.4" cy="6.1" rx="2.1" ry="2.8" />
          <ellipse cx="16.1" cy="7.1" rx="2.1" ry="2.7" transform="rotate(16 16.1 7.1)" />
          <ellipse cx="19.3" cy="11.1" rx="1.9" ry="2.4" transform="rotate(34 19.3 11.1)" />
          <path d="M12.1 11.6c2.6 0 5.4 2.3 5.4 5.1 0 2.1-1.6 3.4-3.6 3.4-1 0-1.5-.4-2.4-.4s-1.4.4-2.4.4c-2 0-3.6-1.3-3.6-3.4 0-2.8 2.8-5.1 5.4-5.1z" />
        </svg>
      )}

      {logo === "cat" && (
        <svg viewBox="0 0 24 24" className={icon} fill="currentColor">
          <path d="M5 4.2l3.4 2.6h7.2L19 4.2l.9 6.1c.4 4.6-2.7 8.7-7.9 8.7S4.7 14.9 5.1 10.3z" />
          <circle cx="9.4" cy="12.6" r="1.15" fill="var(--primary)" />
          <circle cx="14.6" cy="12.6" r="1.15" fill="var(--primary)" />
          <path d="M12 15.1l-1.1 1.2h2.2z" fill="var(--primary)" />
        </svg>
      )}

      {logo === "monogram" && (
        <span className={cn("font-display font-bold", size === "lg" ? "text-xl" : "text-sm")}>
          M
        </span>
      )}

      {logo === "spark" && (
        <svg viewBox="0 0 24 24" className={icon} fill="currentColor">
          <path d="M12 2l1.9 6.1L20 10l-6.1 1.9L12 18l-1.9-6.1L4 10l6.1-1.9L12 2z" />
          <path d="M19 15l.9 2.6L22.5 18.5l-2.6.9L19 22l-.9-2.6L15.5 18.5l2.6-.9L19 15z" opacity="0.7" />
        </svg>
      )}

      {logo === "orbit" && (
        <svg viewBox="0 0 24 24" className={icon} fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="3.2" fill="currentColor" stroke="none" />
          <ellipse cx="12" cy="12" rx="9.5" ry="4.2" transform="rotate(-28 12 12)" />
          <circle cx="20" cy="7.5" r="1.6" fill="currentColor" stroke="none" />
        </svg>
      )}

      {logo === "book" && (
        <svg viewBox="0 0 24 24" className={icon} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H19v15H6.5A2.5 2.5 0 0 0 4 20.5z" />
          <path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H19v3H6.5A2.5 2.5 0 0 1 4 20.5z" />
          <path d="M9 7.5h6" />
        </svg>
      )}

      {logo === "flame" && (
        <svg viewBox="0 0 24 24" className={icon} fill="currentColor">
          <path d="M12 2c1.2 3.2-.6 4.6-1.8 6C9 9.6 8 11 8 13.2A4 4 0 0 0 12 17a4 4 0 0 0 4-3.8c0-1.4-.6-2.4-1.3-3.3-.4 1-1.1 1.6-2 1.9.6-2.6-.2-5.2-2.7-9.8z" />
          <path d="M12 22a6 6 0 0 0 6-6c0-1.6-.6-3-1.6-4.2.2 2.6-1.4 4.2-3.4 4.2a3 3 0 0 1-3-3c0-.6.1-1.1.3-1.6A6 6 0 0 0 6 16a6 6 0 0 0 6 6z" opacity="0.65" />
        </svg>
      )}

      {logo === "compass" && (
        <svg viewBox="0 0 24 24" className={icon} fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="9" />
          <path d="M15.5 8.5l-2 5-5 2 2-5z" fill="currentColor" stroke="none" />
        </svg>
      )}
    </span>
  );
}