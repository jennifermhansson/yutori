import { Card, Loader, Stack, Text } from "@mantine/core";
import { useQuote } from "../hooks/useQuote";

export default function QuoteContainer() {
  const { quote, isLoading } = useQuote();

  if (isLoading) {
    return (
      <Card withBorder w="100%">
        <Stack w="100%" align="center" justify="center" h="150px">
          <Loader color="var(--color-focus)" />
        </Stack>
      </Card>
    );
  }

  const displayQuote = quote ?? {
    quote: "Every day is a fresh start.",
    author: "Unknown",
  }; // sets a placeholder quote if fetching fails

  return (
    <Card withBorder w="100%">
      <Stack w="100%" h="150px" align="center" justify="center">
        <Text fs="italic" ta="center">
          "{displayQuote.quote}"
        </Text>
        <Text fw={600} ta="center">
          — {displayQuote.author}
        </Text>
      </Stack>
    </Card>
  );
}
