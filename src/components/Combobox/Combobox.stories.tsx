import type { Meta, StoryObj } from "@storybook/react-vite";
import Combobox from "./Combobox";

const options = [
  { label: "Almaty", value: "almaty" },
  { label: "Astana", value: "astana" },
  { label: "Shymkent", value: "shymkent" },
  { disabled: true, label: "Unavailable city", value: "unavailable" },
];

const meta: Meta<typeof Combobox> = {
  component: Combobox,
  args: {
    label: "City",
    onValueChange: () => {},
    options,
    placeholder: "Start typing a city",
    value: "",
  },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 420 }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof Combobox>;

export const Default: Story = {};

export const Selected: Story = {
  args: {
    value: "almaty",
  },
};

export const CustomValue: Story = {
  args: {
    allowCustomValue: true,
  },
};

export const WithError: Story = {
  args: {
    error: "Select a city",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    value: "astana",
  },
};
