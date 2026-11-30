import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
};

/** Official Tyto Wing Shield vector emblem (Amber Iris). */
export default function Logo({ className }: LogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      fill="none"
      className={cn("text-foreground", className)}
      aria-label="Tyto"
    >
      <title>Tyto</title>
      <path
        d="M36 62 L116 108 V156 L36 110 Z M220 62 L140 108 V156 L220 110 Z"
        fill="currentColor"
      />
      <path
        d="M80 154 L128 182 L176 154 V190 L128 218 L80 190 Z"
        className="fill-[#D97706] dark:fill-[#F59E0B]"
      />
      <circle
        cx="128"
        cy="64"
        r="24"
        className="fill-[#D97706] dark:fill-[#F59E0B]"
      />
    </svg>
  );
}
