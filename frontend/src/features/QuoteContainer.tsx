import { Card, Stack, Text } from "@mantine/core";
import { getRandomQuote } from "../api/quoteOfTheDay";
import { useMemo } from "react";

export default function QuoteContainer() {
  const quote = useMemo(() => getRandomQuote(), []);
  return (
    <Card
      withBorder
      w="100%"
      style={{
        background: "var(--container-bg)",
        borderColor: "var(--container-border)",
        borderRadius: "var(--container-border-radius)",
        boxShadow: "var(--shadow-soft)",
      }}
    >
      <Stack
        w="100%"
        h="150px"
        align="center"
        justify="center"
      >
        <Text
          fs="italic"
          size="lg"
          ta="center"
          style={{
            color: "var(--main-color)",
          }}
        >
          "{quote.text}"
        </Text>
        <Text
          fw={600}
          ta="center"
          style={{
            color: "var(--text-muted-color)",
          }}
        >
          — {quote.author}
        </Text>
      </Stack>
    </Card>
  );
}
