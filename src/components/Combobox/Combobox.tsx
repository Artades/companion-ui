import { forwardRef, useEffect, useMemo, useState } from "react";
import type {
  FocusEvent,
  InputHTMLAttributes,
  KeyboardEvent,
} from "react";
import classNames from "../../helpers/classNames";
import useFieldControl from "../../helpers/useFieldControl";
import styles from "./Combobox.module.scss";

type NativeComboboxProps = Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "children" | "defaultValue" | "onChange" | "value"
>;

interface ComboboxOption {
  disabled?: boolean;
  label: string;
  value: string;
}

interface ComboboxProps extends NativeComboboxProps {
  allowCustomValue?: boolean;
  error?: string;
  label?: string;
  onValueChange: (value: string) => void;
  options: readonly ComboboxOption[];
  value: string;
}

const Combobox = forwardRef<HTMLInputElement, ComboboxProps>(
  (
    {
      "aria-describedby": ariaDescribedBy,
      allowCustomValue = false,
      className = "",
      disabled,
      error,
      id,
      label,
      onBlur,
      onFocus,
      onKeyDown,
      onValueChange,
      options,
      value,
      ...props
    },
    ref,
  ) => {
    const selectedLabel =
      options.find((option) => option.value === value)?.label ?? value;
    const [inputValue, setInputValue] = useState(selectedLabel);
    const [isOpen, setIsOpen] = useState(false);
    const [activeIndex, setActiveIndex] = useState(-1);

    useEffect(() => {
      setInputValue(selectedLabel);
    }, [selectedLabel]);

    const filteredOptions = useMemo(() => {
      const query = inputValue.trim().toLocaleLowerCase();

      if (!query) return options;

      return options.filter((option) =>
        option.label.toLocaleLowerCase().includes(query),
      );
    }, [inputValue, options]);

    const { controlId, describedBy, errorId } = useFieldControl({
      ariaDescribedBy,
      error,
      id,
    });
    const listboxId = `${controlId}-listbox`;
    const activeOptionId =
      isOpen && activeIndex >= 0
        ? `${controlId}-option-${activeIndex}`
        : undefined;

    const classes = classNames(
      styles.combobox,
      error && styles.hasError,
      label && styles.hasLabel,
      disabled && styles.disabled,
      isOpen && styles.open,
      className,
    );

    const selectValue = (nextValue: string, nextLabel: string) => {
      setInputValue(nextLabel);
      setIsOpen(false);
      setActiveIndex(-1);

      if (nextValue !== value) {
        onValueChange(nextValue);
      }
    };

    const commitInputValue = () => {
      const nextValue = inputValue.trim();
      const exactOption = options.find(
        (option) =>
          !option.disabled &&
          option.label.toLocaleLowerCase() === nextValue.toLocaleLowerCase(),
      );

      if (exactOption) {
        selectValue(exactOption.value, exactOption.label);
      } else if (allowCustomValue && nextValue) {
        selectValue(nextValue, nextValue);
      } else {
        setInputValue(selectedLabel);
        setIsOpen(false);
        setActiveIndex(-1);
      }
    };

    const moveActiveOption = (direction: 1 | -1) => {
      if (!filteredOptions.length) return;

      let nextIndex = activeIndex;

      for (let count = 0; count < filteredOptions.length; count += 1) {
        nextIndex =
          (nextIndex + direction + filteredOptions.length) %
          filteredOptions.length;

        if (!filteredOptions[nextIndex].disabled) {
          setActiveIndex(nextIndex);
          return;
        }
      }
    };

    const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
      onKeyDown?.(event);
      if (event.defaultPrevented) return;

      switch (event.key) {
        case "ArrowDown":
          event.preventDefault();
          setIsOpen(true);
          moveActiveOption(1);
          break;
        case "ArrowUp":
          event.preventDefault();
          setIsOpen(true);
          moveActiveOption(-1);
          break;
        case "Enter": {
          if (!isOpen) return;
          event.preventDefault();
          const activeOption = filteredOptions[activeIndex];

          if (activeOption && !activeOption.disabled) {
            selectValue(activeOption.value, activeOption.label);
          } else {
            commitInputValue();
          }
          break;
        }
        case "Escape":
          if (isOpen) {
            event.preventDefault();
            setInputValue(selectedLabel);
            setIsOpen(false);
            setActiveIndex(-1);
          }
          break;
      }
    };

    const handleBlur = (event: FocusEvent<HTMLInputElement>) => {
      onBlur?.(event);
      if (!event.defaultPrevented) commitInputValue();
    };

    return (
      <div className={classes}>
        <div className={styles.control}>
          {label && (
            <label className={styles.label} htmlFor={controlId}>
              {label}
            </label>
          )}

          <input
            {...props}
            ref={ref}
            aria-activedescendant={activeOptionId}
            aria-autocomplete="list"
            aria-controls={isOpen ? listboxId : undefined}
            aria-describedby={describedBy}
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            aria-invalid={error ? "true" : undefined}
            autoComplete="off"
            disabled={disabled}
            id={controlId}
            role="combobox"
            type="text"
            value={inputValue}
            onBlur={handleBlur}
            onChange={(event) => {
              setInputValue(event.currentTarget.value);
              setActiveIndex(-1);
              setIsOpen(true);
            }}
            onFocus={(event) => {
              onFocus?.(event);
              if (!event.defaultPrevented) setIsOpen(true);
            }}
            onKeyDown={handleKeyDown}
          />

          <span className={styles.chevron} aria-hidden="true" />
        </div>

        {isOpen && (
          <ul className={styles.options} id={listboxId} role="listbox">
            {filteredOptions.length ? (
              filteredOptions.map((option, index) => {
                const isActive = index === activeIndex;
                const isSelected = option.value === value;

                return (
                  <li
                    key={option.value}
                    aria-disabled={option.disabled || undefined}
                    aria-selected={isSelected}
                    className={classNames(
                      styles.option,
                      isActive && styles.active,
                      isSelected && styles.selected,
                      option.disabled && styles.optionDisabled,
                    )}
                    id={`${controlId}-option-${index}`}
                    role="option"
                    onMouseDown={(event) => {
                      event.preventDefault();
                      if (!option.disabled) {
                        selectValue(option.value, option.label);
                      }
                    }}
                    onMouseEnter={() => {
                      if (!option.disabled) setActiveIndex(index);
                    }}
                  >
                    {option.label}
                  </li>
                );
              })
            ) : (
              <li className={styles.empty}>No options found</li>
            )}
          </ul>
        )}

        {error && (
          <span className={styles.error} id={errorId} role="alert">
            {error}
          </span>
        )}
      </div>
    );
  },
);

Combobox.displayName = "Combobox";

export type { ComboboxOption, ComboboxProps };
export default Combobox;
