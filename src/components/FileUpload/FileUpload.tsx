import {
  forwardRef,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type InputHTMLAttributes,
} from "react";
import classNames from "../../helpers/classNames";
import useFieldControl from "../../helpers/useFieldControl";
import styles from "./FileUpload.module.scss";

interface FileUploadProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "type" | "value"
> {
  hint?: string;
  error?: string;
  onFilesChange?: (files: File[]) => void;
}

const getFileKey = (file: File) =>
  `${file.name}-${file.size}-${file.lastModified}`;

const removeDuplicateFiles = (files: File[]) => {
  const uniqueFiles = new Map<string, File>();

  files.forEach((file) => {
    uniqueFiles.set(getFileKey(file), file);
  });

  return Array.from(uniqueFiles.values());
};

const FileUpload = forwardRef<HTMLInputElement, FileUploadProps>(
  (
    {
      "aria-describedby": ariaDescribedBy,
      className = "",
      disabled,
      error,
      hint,
      id,
      multiple,
      onChange,
      onFilesChange,
      ...props
    },
    ref,
  ) => {
    const [isDragging, setIsDragging] = useState(false);
    const [files, setFiles] = useState<File[]>([]);
    const inputRef = useRef<HTMLInputElement | null>(null);
    const { controlId, describedBy, errorId } = useFieldControl({
      ariaDescribedBy,
      error,
      id,
    });
    const hintId = hint ? `${controlId}-hint` : undefined;
    const inputDescribedBy =
      [describedBy, hintId].filter(Boolean).join(" ") || undefined;

    const classes = classNames(
      styles.fileUpload,
      error && styles.hasError,
      disabled && styles.disabled,
      isDragging && styles.isDragging,
      className,
    );

    const setInputRef = (node: HTMLInputElement | null) => {
      inputRef.current = node;

      if (typeof ref === "function") {
        ref(node);
      } else if (ref) {
        ref.current = node;
      }
    };

    const updateFiles = (nextFiles: File[]) => {
      const uniqueFiles = removeDuplicateFiles(nextFiles);
      const acceptedFiles = multiple ? uniqueFiles : uniqueFiles.slice(0, 1);

      setFiles(acceptedFiles);
      onFilesChange?.(acceptedFiles);
    };

    const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
      updateFiles(Array.from(event.currentTarget.files ?? []));
      onChange?.(event);
    };

    const handleDragEnter = (event: DragEvent<HTMLLabelElement>) => {
      event.preventDefault();

      if (!disabled) {
        setIsDragging(true);
      }
    };

    const handleDragOver = (event: DragEvent<HTMLLabelElement>) => {
      event.preventDefault();
    };

    const handleDragLeave = (event: DragEvent<HTMLLabelElement>) => {
      if (
        event.relatedTarget instanceof Node &&
        event.currentTarget.contains(event.relatedTarget)
      ) {
        return;
      }

      setIsDragging(false);
    };

    const handleDrop = (event: DragEvent<HTMLLabelElement>) => {
      event.preventDefault();
      setIsDragging(false);

      if (disabled) {
        return;
      }

      const droppedFiles = Array.from(event.dataTransfer.files);

      updateFiles(
        multiple ? [...files, ...droppedFiles] : droppedFiles.slice(0, 1),
      );
    };

    const clearFiles = () => {
      if (inputRef.current) {
        inputRef.current.value = "";
      }

      setFiles([]);
      onFilesChange?.([]);
    };

    const formatFileSize = (size: number) => {
      if (size < 1024) {
        return `${size} Б`;
      }

      if (size < 1024 * 1024) {
        return `${(size / 1024).toFixed(1)} КБ`;
      }

      return `${(size / (1024 * 1024)).toFixed(1)} МБ`;
    };

    return (
      <div className={classes}>
        <label
          className={styles.uploadZone}
          htmlFor={controlId}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
        >
          <svg aria-hidden="true" className={styles.icon} viewBox="0 0 24 24">
            <path d="M12 16V4m0 0L7.5 8.5M12 4l4.5 4.5M5 14v4a2 2 0 002 2h10a2 2 0 002-2v-4" />
          </svg>

          <span className={styles.title}>
            Перетащи файл сюда или нажми для выбора
          </span>

          {hint && (
            <span className={styles.uploadZoneHint} id={hintId}>
              {hint}
            </span>
          )}

          <input
            {...props}
            ref={setInputRef}
            aria-describedby={inputDescribedBy}
            aria-invalid={error ? "true" : undefined}
            disabled={disabled}
            id={controlId}
            multiple={multiple}
            onChange={handleChange}
            type="file"
          />
        </label>

        {files.length > 0 && (
          <div className={styles.selectedFiles}>
            <div className={styles.selectedFilesHeader}>
              <span>
                {multiple
                  ? `Выбрано файлов: ${files.length}`
                  : "Выбранный файл"}
              </span>
              <button disabled={disabled} onClick={clearFiles} type="button">
                Очистить
              </button>
            </div>

            <ul className={styles.fileList}>
              {files.map((file) => (
                <li key={getFileKey(file)}>
                  <span className={styles.fileName} title={file.name}>
                    {file.name}
                  </span>
                  <span className={styles.fileSize}>
                    {formatFileSize(file.size)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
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

FileUpload.displayName = "FileUpload";

export type { FileUploadProps };
export default FileUpload;
