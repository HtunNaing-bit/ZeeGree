"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

export type MenuOption = {
  value: string;
  label: string;
};

export function MenuSelect({
  value,
  options,
  onChange,
  label,
  className,
  buttonClassName,
  align = "left",
}: {
  value: string;
  options: MenuOption[];
  onChange: (value: string) => void;
  label: string;
  className?: string;
  buttonClassName?: string;
  align?: "left" | "right";
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonId = useId();
  const listId = useId();
  const selected = options.find((option) => option.value === value);

  useEffect(() => {
    function onPointer(event: MouseEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div ref={rootRef} className={cn("relative", className)}>
      <button
        id={buttonId}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={listId}
        aria-label={label}
        className={cn(
          "inline-flex h-10 w-full items-center justify-between gap-2 rounded-[10px] border border-line bg-white px-3 text-left text-sm text-charcoal transition-colors duration-150 hover:bg-background",
          buttonClassName,
        )}
        onClick={() => setOpen((current) => !current)}
      >
        <span className="truncate">{selected?.label ?? label}</span>
        <ChevronDown className="h-4 w-4 shrink-0 text-muted" />
      </button>
      {open ? (
        <ul
          id={listId}
          role="listbox"
          aria-labelledby={buttonId}
          className={cn(
            "absolute z-50 mt-1 max-h-72 min-w-full overflow-y-auto rounded-[10px] border border-line bg-white py-1",
            align === "right" ? "right-0" : "left-0",
          )}
        >
          {options.map((option) => {
            const active = option.value === value;
            return (
              <li key={option.value} role="option" aria-selected={active}>
                <button
                  type="button"
                  className={cn(
                    "flex w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm transition-colors duration-150",
                    active ? "bg-soft-red text-charcoal" : "text-charcoal hover:bg-background",
                  )}
                  onClick={() => {
                    onChange(option.value);
                    setOpen(false);
                  }}
                >
                  <span>{option.label}</span>
                  {active ? <Check className="h-4 w-4 text-primary" /> : null}
                </button>
              </li>
            );
          })}
        </ul>
      ) : null}
    </div>
  );
}
