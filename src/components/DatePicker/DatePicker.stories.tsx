import type { Meta, StoryObj } from "@storybook/react-vite";
import DatePicker from "./DatePicker";

const meta: Meta<typeof DatePicker> = {
  component: DatePicker,
  args: {
    label: "Date",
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

type Story = StoryObj<typeof DatePicker>;

export const Default: Story = {
  args: {},
};

export const Filled: Story = {
  args: {
    defaultValue: "2026-08-04",
  },
};

export const WithLimits: Story = {
  args: {
    min: "2026-01-01",
    max: "2026-12-31",
  },
};

export const WithError: Story = {
  args: {
    error: "Select a date",
  },
};

export const Disabled: Story = {
  args: {
    defaultValue: "2026-08-04",
    disabled: true,
  },
};
