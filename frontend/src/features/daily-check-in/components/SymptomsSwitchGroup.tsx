import { Switch, Stack, Title, SimpleGrid, Text } from "@mantine/core";
import type {
  DailyCheckInBooleanField,
  DailyCheckInData,
} from "../types/dailyCheckIn";

type Field = {
  name: DailyCheckInBooleanField;
  label: string;
};

type Props = {
  title?: string;
  fields: Field[];
  formData: DailyCheckInData;
  onChange: (field: DailyCheckInBooleanField, value: boolean) => void;
};

export function SymptomsSwitchGroup({
  title,
  fields,
  formData,
  onChange,
}: Props) {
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
      {title && (
        <Title
          order={5}
          data-cy="symptoms-title"
        >
          {title}
        </Title>
      )}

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
              {field.label}
            </Text>

            <Switch
              classNames={{
                input: "switch-input",
                track: "switch-track",
                thumb: "switch-thumb",
              }}
              data-cy="symptom-switch"
              checked={formData[field.name] === true}
              onChange={(event) =>
                onChange(field.name, event.currentTarget.checked)
              }
              size="md"
              radius="xl"
            />
          </Stack>
        ))}
      </SimpleGrid>
    </Stack>
  );
}
