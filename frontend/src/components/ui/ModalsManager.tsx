import { Button, Text } from "@mantine/core";
import { modals } from "@mantine/modals";
import { Icons } from "./iconsLibrary";

type Props = {
  disabled?: boolean;
  onConfirm: () => void;
  onCancel?: () => void;
};

export default function DeleteModal({ disabled, onConfirm, onCancel }: Props) {
  const openDeleteModal = () =>
    modals.openConfirmModal({
      title: "Delete daily-check-in",
      centered: true,
      children: (
        <Text size="sm">
          Are you sure you want to delete your daily check in? This action will
          permantly delete the entry.
        </Text>
      ),
      labels: { confirm: "Delete", cancel: "Cancel" },
      confirmProps: { color: "red" },
      onCancel,
      onConfirm,
    });

  return (
    <Button
      onClick={openDeleteModal}
      styles={{
        root: {
          backgroundColor: "var(--color-focus)",
          color: "var(--color-inverted)",
          paddingInline: 16,
          paddingBlock: 8,
        },
      }}
      disabled={disabled}
    >
      <Icons.delete />
    </Button>
  );
}
