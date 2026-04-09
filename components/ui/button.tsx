import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "secondary";
};

export function Button({ className, variant = "default", ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center rounded-full px-4 py-2 text-sm font-medium transition",
        variant === "default" && "bg-indigo-500 text-white hover:bg-indigo-400",
        variant === "secondary" && "bg-white/5 text-white hover:bg-white/10",
        className,
      )}
      {...props}
    />
  );
}