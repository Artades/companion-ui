import type { Meta, StoryObj } from "@storybook/react-vite";
import Card from "./Card";

const meta: Meta<typeof Card> = {
  title: "Components/Card",
  component: Card,
  parameters: { layout: "centered" },
};

export default meta;

type Story = StoryObj<typeof Card>;

export const Default: Story = {
  args: { children: "Настройки профиля" },
};

export const WithContent: Story = {
  args: {
    children: (
      <>
        <h3>Уведомления</h3>
        <p>Управляйте уведомлениями о новых сообщениях.</p>
      </>
    ),
  },
};
