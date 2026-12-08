import type { Meta, StoryObj } from "@storybook/react-vite";
import TimePicker from "./TimePicker";

const meta: Meta<typeof TimePicker> = {
  component: TimePicker,
  args: {
    label: "Time",
  },
  argTypes: {
    disabled: {
      control: "boolean",
    },
    readOnly: {
      control: "boolean",
    },
  },
};

export default meta;

type Story = StoryObj<typeof TimePicker>;

export const Default: Story = {
  args: {},
};

export const Filled: Story = {
  args: {
    defaultValue: "14:30",
  },
};

export const WithLimits: Story = {
  args: {
    min: "09:00",
    max: "18:00",
    step: 900,
  },
};

export const WithError: Story = {
  args: {
    error: "Select a time",
  },
};

export const Disabled: Story = {
  args: {
    defaultValue: "14:30",
    disabled: true,
  },
};
