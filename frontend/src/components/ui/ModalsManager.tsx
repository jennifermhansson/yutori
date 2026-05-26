import { Stack, Text } from "@mantine/core";
import { modals } from "@mantine/modals";

type Props = {
  onClose: () => void;
  onRegister: () => void;
};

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
      color: "var(--button-bg-color)",
      loading: isDeleting,
      disabled: isDeleting,
    },
    cancelProps: {
      disabled: isDeleting,
      className: "btn-secondary",
    },
    onConfirm,
  });
}

export function openDailyCheckInPromptModal({ onClose, onRegister }: Props) {
  modals.open({
    centered: true,
    size: "xs",
    withCloseButton: true,
    onClose,
    children: (
      <Stack
        align="center"
        gap="md"
        p="sm"
      >
        <Text ta="center">
          You haven't created <br />a check-in for today!
        </Text>

        <button
          className="bg-[var(--button-bg-color)] m-5 p-5 rounded-2xl text-[var(--button-text-color)] cursor-pointer"
          onClick={() => {
            onRegister();
            modals.closeAll();
          }}
          data-cy="prompt-entry-button"
        >
          Register your day
        </button>
      </Stack>
    ),
  });
}
