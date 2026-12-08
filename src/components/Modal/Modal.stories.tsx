import { useState, type ComponentProps } from "react";
import type { Meta, StoryObj } from "@storybook/react-vite";
import Button from "../Button/Button";
import Input from "../Input/Input";
import TextArea from "../TextArea/TextArea";
import Modal from "./Modal";
import Checkbox from "../Checkbox/Checkbox";
const meta: Meta<typeof Modal> = {
  component: Modal,
  args: {
    heading: "Изменить событие",
    open: false,
    onClose: () => {},
  },
};

export default meta;

type Story = StoryObj<typeof Modal>;
type ModalExampleProps = ComponentProps<typeof Modal>;

const ModalExample = (args: ModalExampleProps) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>Изменить событие</Button>

      <Modal
        {...args}
        open={open}
        onClose={() => setOpen(false)}
        footerContent={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Отмена
            </Button>

            <Button onClick={() => setOpen(false)}>Сохранить</Button>
          </>
        }
      >
        <div
          style={{
            display: "grid",
            gap: 20,
          }}
        >
          <Input label="Название события" defaultValue="Поход в горы" />

          <TextArea
            label="Описание"
            defaultValue="Однодневный поход для небольшой компании"
          />

          <Checkbox label="Сделать приватным" />
        </div>
      </Modal>
    </>
  );
};

export const Default: Story = {
  render: (args) => <ModalExample {...args} />,
};
