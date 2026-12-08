import { forwardRef, type HTMLAttributes } from "react";
import classNames from "../../helpers/classNames";
import styles from "./Card.module.scss";

type CardProps = HTMLAttributes<HTMLDivElement>;

const Card = forwardRef<HTMLDivElement, CardProps>(
  ({ children, className, ...props }, ref) => (
    <div {...props} ref={ref} className={classNames(styles.card, className)}>
      {children}
    </div>
  ),
);

Card.displayName = "Card";

export type { CardProps };
export default Card;
