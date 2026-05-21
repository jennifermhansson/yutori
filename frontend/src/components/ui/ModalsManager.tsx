import { Text } from "@mantine/core";
import { modals } from "@mantine/modals";

export function openDeleteModal({
  onConfirm,
  isDeleting = false,
}: {
  onConfirm: () => void;
  isDeleting?: boolean;
}) {
  modals.openConfirmModal({
    title: "Delete daily-check-in",
    centered: true,
    children: (
      <Text size="sm">
        Are you sure you want to delete your daily check in? This action will
        permanently delete the entry.
      </Text>
    ),
    labels: {
      confirm: "Delete",
      cancel: "Cancel",
    },
    confirmProps: {
      color: "red",
      loading: isDeleting,
      disabled: isDeleting,
    },
    cancelProps: {
      disabled: isDeleting,
    },
    onConfirm,
  });
}
