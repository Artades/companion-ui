import { createContext, useContext, type ReactNode } from "react";

type ToastVariant = "error" | "info" | "success" | "warning";

interface ToastOptions {
  description?: ReactNode;
  duration?: number;
  title: string;
  variant?: ToastVariant;
}

type ToastShortcutOptions = Omit<ToastOptions, "title" | "variant">;

interface ToastApi {
  dismiss: (id: number) => void;
  error: (title: string, options?: ToastShortcutOptions) => number;
  info: (title: string, options?: ToastShortcutOptions) => number;
  show: (options: ToastOptions) => number;
  success: (title: string, options?: ToastShortcutOptions) => number;
  warning: (title: string, options?: ToastShortcutOptions) => number;
}

const ToastContext = createContext<ToastApi | null>(null);

const useToast = () => {
  const context = useContext(ToastContext);

  if (!context) {
    throw new Error("useToast must be used within ToastProvider");
  }

  return context;
};

export type { ToastApi, ToastOptions, ToastShortcutOptions, ToastVariant };
export { ToastContext, useToast };
