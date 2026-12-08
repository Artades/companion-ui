import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import { createPortal } from "react-dom";
import classNames from "../../helpers/classNames";
import {
  ToastContext,
  type ToastApi,
  type ToastOptions,
  type ToastShortcutOptions,
  type ToastVariant,
} from "./ToastContext";
import styles from "./Toast.module.scss";

interface ToastData extends ToastOptions {
  id: number;
}


interface ToastProviderProps {
  children: ReactNode;
  defaultDuration?: number;
  limit?: number;
}

interface ToastProps extends HTMLAttributes<HTMLDivElement> {
  description?: ReactNode;
  title: string;
  variant?: ToastVariant;
  onClose: () => void;
}

const Toast = ({
  className = "",
  description,
  onClose,
  title,
  variant = "info",
  ...props
}: ToastProps) => (
  <div
    {...props}
    className={classNames(styles.toast, styles[variant], className)}
    role={variant === "error" ? "alert" : "status"}
  >
    <div className={styles.body}>
      <strong className={styles.title}>{title}</strong>
      {description && <div className={styles.description}>{description}</div>}
    </div>
    <button
      aria-label="Закрыть уведомление"
      className={styles.close}
      onClick={onClose}
      type="button"
    >
      <svg aria-hidden="true" viewBox="0 0 16 16">
        <path d="M3 3l10 10M13 3L3 13" />
      </svg>
    </button>
  </div>
);

const ToastProvider = ({
  children,
  defaultDuration = 5000,
  limit = 5,
}: ToastProviderProps) => {
  const [toasts, setToasts] = useState<ToastData[]>([]);
  const nextId = useRef(0);
  const timers = useRef(new Map<number, number>());

  const dismiss = useCallback((id: number) => {
    const timer = timers.current.get(id);
    if (timer !== undefined) window.clearTimeout(timer);
    timers.current.delete(id);
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  useEffect(
    () => () => {
      timers.current.forEach((timer) => window.clearTimeout(timer));
      timers.current.clear();
    },
    [],
  );

  const show = useCallback(
    (options: ToastOptions) => {
      const id = ++nextId.current;
      const duration = options.duration ?? defaultDuration;

      setToasts((current) => [...current, { ...options, id }].slice(-limit));

      if (duration > 0) {
        const timer = window.setTimeout(() => dismiss(id), duration);
        timers.current.set(id, timer);
      }

      return id;
    },
    [defaultDuration, dismiss, limit],
  );

  const api = useMemo<ToastApi>(() => {
    const withVariant = (variant: ToastVariant) =>
      (title: string, options: ToastShortcutOptions = {}) =>
        show({ ...options, title, variant });

    return {
      dismiss,
      error: withVariant("error"),
      info: withVariant("info"),
      show,
      success: withVariant("success"),
      warning: withVariant("warning"),
    };
  }, [dismiss, show]);

  return (
    <ToastContext.Provider value={api}>
      {children}
      {typeof document !== "undefined" &&
        createPortal(
          <div className={styles.viewport} aria-label="Уведомления">
            {toasts.map((toast) => (
              <Toast
                key={toast.id}
                description={toast.description}
                onClose={() => dismiss(toast.id)}
                title={toast.title}
                variant={toast.variant}
              />
            ))}
          </div>,
          document.body,
        )}
    </ToastContext.Provider>
  );
};

export type { ToastProps, ToastProviderProps };
export { ToastProvider };
export default Toast;
