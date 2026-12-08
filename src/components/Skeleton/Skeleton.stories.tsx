import type { Meta, StoryObj } from "@storybook/react-vite";
import Skeleton from "./Skeleton";
import styles from "./Skeleton.stories.module.scss";

const meta: Meta<typeof Skeleton> = {
  title: "Components/Skeleton",
  component: Skeleton,
  argTypes: {
    variant: { control: "select", options: ["text", "circle"] },
  },
};

export default meta;

type Story = StoryObj<typeof Skeleton>;

export const Default: Story = {
  render: (args) => (
    <div className={styles.preview}>
      <Skeleton {...args} />
    </div>
  ),
};

export const Profile: Story = {
  render: () => (
    <div className={styles.profile}>
      <Skeleton variant="circle" />
      <div className={styles.lines}>
        <Skeleton />
        <Skeleton className={styles.shortLine} />
      </div>
    </div>
  ),
};
