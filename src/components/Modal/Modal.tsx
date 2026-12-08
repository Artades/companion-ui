import {
  forwardRef,
  useEffect,
  useId,
  type HTMLAttributes,
  type ReactNode,
} from "react";
import classNames from "../../helpers/classNames";
import styles from "./Modal.module.scss";

interface ModalProps extends HTMLAttributes<HTMLDivElement> {
  open: boolean;
  heading: string;
  children: ReactNode;
  footerContent?: ReactNode;
  onClose: () => void;
}

const Modal = forwardRef<HTMLDivElement, ModalProps>(
  (
    {
      open,
      heading,
      children,
      footerContent,
      onClose,
      className = "",
      ...props
    },
    ref,
  ) => {
    const headingId = useId();

    useEffect(() => {
      if (!open) return;

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          onClose();
        }
      };

      document.addEventListener("keydown", handleKeyDown);

      return () => {
        document.removeEventListener("keydown", handleKeyDown);
      };
    }, [open, onClose]);

    if (!open) return null;

    return (
      <div
        className={styles.overlay}
        onMouseDown={(event) => {
          if (event.target === event.currentTarget) {
            onClose();
          }
        }}
      >
        <div
          {...props}
          ref={ref}
          aria-labelledby={headingId}
          aria-modal="true"
          className={classNames(styles.modal, className)}
          role="dialog"
        >
          <header className={styles.header}>
            <h2 id={headingId}>{heading}</h2>

            <button
              aria-label="Закрыть"
              className={styles.close}
              onClick={onClose}
              type="button"
            >
              ×
            </button>
          </header>

          <div className={styles.content}>{children}</div>

          {footerContent && (
            <footer className={styles.footer}>{footerContent}</footer>
          )}
        </div>
      </div>
    );
  },
);

Modal.displayName = "Modal";

export type { ModalProps };
export default Modal;