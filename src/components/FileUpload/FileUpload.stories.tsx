import type { Meta, StoryObj } from "@storybook/react-vite";
import FileUpload from "./FileUpload";

const meta = {
  component: FileUpload,
  args: {
    hint: "PNG, JPG или PDF, до 10 МБ",
    accept: "image/png",
  },
} satisfies Meta<typeof FileUpload>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Multiple: Story = {
  args: {
    multiple: true,
    hint: "Можно выбрать несколько файлов",
  },
};

export const WithError: Story = {
  args: {
    error: "Не удалось загрузить файл",
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
  },
};
