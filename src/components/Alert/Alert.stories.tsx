import type { Meta, StoryObj } from "@storybook/react-vite";
import Alert from "./Alert";

const meta: Meta<typeof Alert> = {
  component: Alert,
  args: {
    children: "Something important happened.",
    heading: "Information",
    variant: "info",
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 480 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const Default: Story = {};

export const Success: Story = {
  args: {
    children: "Your changes have been saved.",
    heading: "Saved",
    variant: "success",
  },
};

export const Error: Story = {
  args: {
    children: "Check the entered data and try again.",
    heading: "Could not save",
    variant: "error",
  },
};

export const Dismissible: Story = {
  args: {
    dismissible: true,
    onClose: () => {},
  },
};
