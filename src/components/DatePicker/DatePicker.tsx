import { forwardRef } from "react";
import type { InputHTMLAttributes } from "react";
import classNames from "../../helpers/classNames";
import useFieldControl from "../../helpers/useFieldControl";
import styles from "./DatePicker.module.scss";

type NativeDatePickerProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
>;

interface DatePickerProps extends NativeDatePickerProps {
  label?: string;
  error?: string;
}

const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(
  (
    {
      "aria-describedby": ariaDescribedBy,
      className = "",
      disabled,
      error,
      id,
      label,
      readOnly,
      ...props
    },
    ref,
  ) => {
    const { controlId, describedBy, errorId } = useFieldControl({
      ariaDescribedBy,
      error,
      id,
    });

    const classes = classNames(
      styles.datePicker,
      error && styles.hasError,
      disabled && styles.disabled,
      readOnly && styles.readOnly,
      className,
    );

    return (
      <label className={classes}>
        {label && <span className={styles.label}>{label}</span>}

        <span className={styles.control}>
          <input
            {...props}
            ref={ref}
            aria-describedby={describedBy}
            aria-invalid={error ? "true" : undefined}
            disabled={disabled}
            id={controlId}
            readOnly={readOnly}
            type="date"
            onClick={(event) => {
              props.onClick?.(event);

              if (!event.defaultPrevented && !disabled && !readOnly) {
                event.currentTarget.showPicker();
              }
            }}
          />

          <svg
            aria-hidden="true"
            className={styles.icon}
            viewBox="0 0 24 24"
          >
            <path d="M7 3v3M17 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z" />
            <path d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01" />
          </svg>
        </span>

        {error && (
          <span className={styles.error} id={errorId} role="alert">
            {error}
          </span>
        )}
      </label>
    );
  },
);

DatePicker.displayName = "DatePicker";

export type { DatePickerProps };
export default DatePicker;
