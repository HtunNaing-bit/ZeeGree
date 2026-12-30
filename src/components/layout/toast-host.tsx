"use client";

import { useToastStore } from "@/stores/toast-store";

export function ToastHost() {
  const toasts = useToastStore((state) => state.toasts);
  const dismiss = useToastStore((state) => state.dismiss);

  if (!toasts.length) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex flex-col items-center gap-2 px-3 md:bottom-6">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="zg-toast-in pointer-events-auto flex max-w-md items-center gap-3 rounded-[10px] border border-line bg-white px-4 py-2.5 text-sm text-charcoal"
          role="status"
        >
          <span>{toast.message}</span>
          {toast.action ? (
            <button
              type="button"
              className="font-semibold text-soft-red"
              onClick={() => {
                toast.action?.onClick();
                dismiss(toast.id);
              }}
            >
              {toast.action.label}
            </button>
          ) : null}
        </div>
      ))}
    </div>
  );
}
