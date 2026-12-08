import { forwardRef, type HTMLAttributes } from "react";
import classNames from "../../helpers/classNames";
import styles from "./Skeleton.module.scss";

interface SkeletonProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "text" | "circle";
}

const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, variant = "text", ...props }, ref) => (
    <div
      aria-hidden="true"
      {...props}
      ref={ref}
      className={classNames(
        styles.skeleton,
        variant === "circle" && styles.circle,
        className,
      )}
    />
  ),
);

Skeleton.displayName = "Skeleton";

export type { SkeletonProps };
export default Skeleton;
