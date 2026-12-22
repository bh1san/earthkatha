"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "motion/react";
import { AlertTriangle, CheckCircle2, Info, X } from "lucide-react";

type ToastType = "success" | "error" | "info";

interface Toast {
  id: string;
  type: ToastType;
  message: string;
}

interface ConfirmOptions {
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
}

interface AdminUiContextValue {
  notify: (message: string, type?: ToastType) => void;
  confirm: (options: ConfirmOptions) => void;
}

const AdminUiContext = createContext<AdminUiContextValue | null>(null);

export function useAdminUi() {
  const ctx = useContext(AdminUiContext);
  if (!ctx) throw new Error("useAdminUi must be used inside ToastProvider");
  return ctx;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [dialog, setDialog] = useState<ConfirmOptions | null>(null);

  const notify = useCallback((message: string, type: ToastType = "success") => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev, { id, type, message }]);
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3400);
  }, []);

  const confirm = useCallback((options: ConfirmOptions) => {
    setDialog(options);
  }, []);

  return (
    <AdminUiContext.Provider value={{ notify, confirm }}>
      {children}

      {/* Toast Stack */}
      <div
        className="fixed bottom-4 right-4 z-[80] flex flex-col gap-2 max-w-sm w-[calc(100vw-2rem)] pointer-events-none"
        aria-live="polite"
      >
        <AnimatePresence>
          {toasts.map((toast) => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className={`pointer-events-auto flex items-start gap-2.5 p-3.5 shadow-lg border text-sm ${
                toast.type === "error"
                  ? "bg-ek-red text-white border-[#953425]"
                  : toast.type === "info"
                    ? "bg-ek-ink text-ek-cream border-ek-gold/40"
                    : "bg-ek-white text-ek-ink border-ek-ink/20"
              }`}
            >
              {toast.type === "error" ? (
                <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" />
              ) : toast.type === "info" ? (
                <Info className="h-4 w-4 text-ek-gold shrink-0 mt-0.5" />
              ) : (
                <CheckCircle2 className="h-4 w-4 text-ek-red shrink-0 mt-0.5" />
              )}
              <span className="flex-1 leading-snug">{toast.message}</span>
              <button
                type="button"
                onClick={() => setToasts((prev) => prev.filter((t) => t.id !== toast.id))}
                aria-label="Dismiss notification"
                className="opacity-70 hover:opacity-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {dialog && (
          <div className="fixed inset-0 z-[90] flex items-center justify-center p-4" role="alertdialog" aria-modal="true">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-ek-ink/60 backdrop-blur-[2px]"
              onClick={() => setDialog(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-md bg-ek-white border border-ek-line-strong p-6 shadow-2xl"
            >
              <h2 className="font-editorial text-xl font-bold text-ek-ink">{dialog.title}</h2>
              <p className="mt-2 text-sm text-ek-muted leading-relaxed">{dialog.description}</p>
              <div className="mt-6 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setDialog(null)}
                  className="px-4 py-2 text-xs font-semibold uppercase tracking-wider border border-ek-line-strong text-ek-ink hover:bg-ek-cream cursor-pointer"
                >
                  {dialog.cancelLabel ?? "Cancel"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    dialog.onConfirm();
                    setDialog(null);
                  }}
                  className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white cursor-pointer ${
                    dialog.destructive
                      ? "bg-ek-red hover:bg-[#9c3b2c]"
                      : "bg-ek-ink hover:bg-ek-ink/90"
                  }`}
                >
                  {dialog.confirmLabel ?? "Confirm"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AdminUiContext.Provider>
  );
}
