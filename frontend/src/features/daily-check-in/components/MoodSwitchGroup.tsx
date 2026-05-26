import { Switch, Stack, Title, SimpleGrid, Text } from "@mantine/core";
import type {
  DailyCheckInBooleanField,
  DailyCheckInData,
} from "../types/dailyCheckIn";

type Field = {
  name: DailyCheckInBooleanField;
  label: string;
  emoji?: string;
};

type Props = {
  title: string;
  fields: Field[];
  formData: DailyCheckInData;
  onChange: (field: DailyCheckInBooleanField, value: boolean) => void;
};

export function MoodSwitchGroup({ title, fields, formData, onChange }: Props) {
  return (
    <Stack
      gap="sm"
      align="center"
      className="w-full border p-6 shadow-(--shadow-soft)"
      style={{
        background: "var(--container-bg)",
        borderColor: "var(--container-border)",
        borderRadius: "var(--container-border-radius)",
      }}
    >
      <Title order={5}>{title}</Title>

      <SimpleGrid
        cols={{ base: 2, sm: 3, md: 4 }}
        spacing="md"
      >
        {fields.map((field) => (
          <Stack
            key={field.name}
            align="center"
            gap={4}
          >
            <Text
              size="sm"
              ta="center"
            >
              {field.emoji ?? ""} {field.label}
            </Text>

            <Switch
              data-cy="mood-switch"
              checked={formData[field.name] === true}
              onChange={(event) =>
                onChange(field.name, event.currentTarget.checked)
              }
              size="md"
              radius="xl"
              withThumbIndicator
              classNames={{
                input: "switch-input",
                track: "switch-track",
                thumb: "switch-thumb",
              }}
            />
          </Stack>
        ))}
      </SimpleGrid>
    </Stack>
  );
}
