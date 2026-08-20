import { cn } from "@/lib/utils";

function Card({ children, className }) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6",
        className
      )}
    >
      {children}
    </div>
  );
}

export default Card;