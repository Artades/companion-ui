import type { Meta, StoryObj } from "@storybook/react-vite";
import AvatarGroup from "./AvatarGroup";

const meta: Meta<typeof AvatarGroup> = {
  title: "Components/AvatarGroup",
  component: AvatarGroup,
  args: {
    max: 1,
    elements: [
      {
        id: "1",
        alt: "Участник события",
        imageUrl: "https://i.pravatar.cc/160",
      },
      {
        id: "2",
        alt: "Участник события",
        imageUrl: "https://i.pravatar.cc/60",
      },
    ],
  },
  argTypes: {
    max: {
      control: {
        type: "number",
        min: 1,
        max: 10,
      },
      description: "Максимальное количество видимых аватаров",
    },

    elements: {
      control: "object",
      description: "Список аватаров",
    },
  },
};

export default meta;

type Story = StoryObj<typeof AvatarGroup>;

export const Sizes: Story = {
  args: {
    max: 1,
    elements: [
      {
        id: "1",
        alt: "Участник события",
        imageUrl: "https://i.pravatar.cc/160",
      },
      {
        id: "2",
        alt: "Участник события",
        imageUrl: "https://i.pravatar.cc/60",
      },
    ],
  },

  render: (args) => (
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <AvatarGroup {...args} />
    </div>
  ),
};
