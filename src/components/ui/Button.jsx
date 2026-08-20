import { cn } from "@/lib/utils";

function Button({ children, className, ...props }) {
  return (
    <button
      className={cn(
        "rounded-lg bg-lime-400 px-5 py-3 font-semibold text-zinc-950 transition hover:bg-lime-300",
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;