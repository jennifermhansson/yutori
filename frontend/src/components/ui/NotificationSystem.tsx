import { notifications } from "@mantine/notifications";

export function SuccessMessage() {
  return notifications.show({
    title: "Success!",
    message: "Your daily check-in was succesfully saved🌟",
    autoClose: 3000,
    position: "top-center",
    color: "var(--color-focus)",
  });
}

export function DeleteMessage() {
  return notifications.show({
    title: "Deleted!",
    message: "Your daily check-in was succesfully deleted👍",
    autoClose: 3000,
    position: "top-center",
    color: "var(--color-focus)",
  });
}

export function ErrorMessage() {
  return notifications.show({
    title: "Error❌",
    message: "Unknown error, please try again!",
    autoClose: 3000,
    position: "top-center",
    color: "var(--color-focus)",
  });
}

export function InvalidSleep() {
  return notifications.show({
    title: "Invalid input",
    message: "Please provide sleep hours 🌙",
    autoClose: 3000,
    position: "top-center",
    color: "var(--color-focus)",
  });
}
