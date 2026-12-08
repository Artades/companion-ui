import { forwardRef } from "react";
import type { InputHTMLAttributes } from "react";
import classNames from "../../helpers/classNames";
import useFieldControl from "../../helpers/useFieldControl";
import styles from "./TimePicker.module.scss";

type NativeTimePickerProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type"
>;

interface TimePickerProps extends NativeTimePickerProps {
  label?: string;
  error?: string;
}

const TimePicker = forwardRef<HTMLInputElement, TimePickerProps>(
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
      styles.timePicker,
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
            type="time"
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
            <circle cx="12" cy="12" r="8.5" />
            <path d="M12 7.5V12l3 2" />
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

TimePicker.displayName = "TimePicker";

export type { TimePickerProps };
export default TimePicker;
