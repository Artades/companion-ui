import { forwardRef } from "react";
import type { HTMLAttributes } from "react";
import Avatar from "../Avatar/Avatar";
import type { AvatarProps } from "../Avatar/Avatar";
import classNames from "../../helpers/classNames";
import styles from "./AvatarGroup.module.scss";

interface AvatarGroupItem
  extends Pick<AvatarProps, "alt" | "imageUrl" | "imageProps"> {
  id: string;
}

interface AvatarGroupProps extends HTMLAttributes<HTMLDivElement> {
  elements: readonly AvatarGroupItem[];
  max?: number;
}

const AvatarGroup = forwardRef<HTMLDivElement, AvatarGroupProps>(
  (
    {
      elements,
      max = 3,
      className = "",
      ...props
    },
    ref,
  ) => {
    const visibleElements = elements.slice(0, max);
    const hiddenCount = Math.max(elements.length - max, 0);

    return (
      <div
        {...props}
        ref={ref}
        className={classNames(styles.avatarGroup, className)}
      >
        {visibleElements.map((element) => (
          <Avatar
            key={element.id}
            alt={element.alt}
            imageProps={element.imageProps}
            imageUrl={element.imageUrl}
            size="small"
          />
        ))}

        {hiddenCount > 0 && (
          <span
            aria-label={`Ещё участников: ${hiddenCount}`}
            className={styles.remainder}
          >
            +{hiddenCount}
          </span>
        )}
      </div>
    );
  },
);

AvatarGroup.displayName = "AvatarGroup";

export type { AvatarGroupItem, AvatarGroupProps };
export default AvatarGroup;