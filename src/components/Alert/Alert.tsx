import type { HTMLAttributes, ReactNode } from "react";
import classNames from "../../helpers/classNames";
import styles from "./Alert.module.scss";

type AlertVariant = "error" | "success" | "info" | "warning";

interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  children?: ReactNode;
  dismissible?: boolean;
  heading?: string;
  onClose?: () => void;
}

const Alert = ({
  children,
  className = "",
  dismissible = false,
  heading,
  onClose,
  role,
  variant = "info",
  ...props
}: AlertProps) => (
  <div
    {...props}
    className={classNames(styles.alert, styles[variant], className)}
    role={role ?? (variant === "error" ? "alert" : "status")}
  >
    {(heading || (dismissible && onClose)) && (
      <div className={styles.header}>
        {heading && <strong className={styles.heading}>{heading}</strong>}
        {dismissible && onClose && (
          <button
            aria-label="Закрыть"
            className={styles.close}
            onClick={onClose}
            type="button"
          >
            <svg aria-hidden="true" viewBox="0 0 16 16">
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </button>
        )}
      </div>
    )}

    {children && <div className={styles.content}>{children}</div>}
  </div>
);

export type { AlertProps, AlertVariant };
export default Alert;
