import type { Meta, StoryObj } from "@storybook/react-vite";
import Toast from "./Toast";

const meta: Meta<typeof Toast> = {
  component: Toast,
  args: {
    description: "Something important happened.",
    onClose: () => {},
    title: "Information",
    variant: "info",
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 380 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Toast>;

export const Default: Story = {};

export const Success: Story = {
  args: {
    description: "You can now invite participants.",
    title: "Event created",
    variant: "success",
  },
};

export const Warning: Story = {
  args: {
    description: "There are only two places left.",
    title: "Almost full",
    variant: "warning",
  },
};

export const Error: Story = {
  args: {
    description: "Check your connection and try again.",
    title: "Could not save",
    variant: "error",
  },
};
