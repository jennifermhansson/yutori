import { Box, Slider, Text } from "@mantine/core";
import { Icons } from "../../../components/ui/iconsLibrary";

type Props = {
  value: number | null;
  onChange: (value: number) => void;
};

export default function SleepHourSlider({ value, onChange }: Props) {
  const sliderValue = value ?? undefined;
  return (
    <Box
      w="100%"
      mt="md"
      pb="xl"
      className="mx-auto max-w-2xl"
    >
      <Text
        size="md"
        fw={500}
        mb="md"
        className="text-center"
      >
        How long was your sleep? <br />
      </Text>

      <Slider
        thumbChildren={
          <Icons.Sleep size={16} style={{ color: "var(--decoration-stroke)" }} />
        }
        min={0}
        max={12}
        step={1}
        value={sliderValue}
        onChange={onChange}
        size="md"
        thumbSize={26}
        styles={{
          thumb: {
            borderWidth: 2,
            padding: 3,
            borderColor: "var(--decoration-stroke)",
            backgroundColor: "var(--container-bg)",
          },
          bar: { backgroundColor: "var(--decoration-stroke)" },
          mark: {
            borderColor: "var(--text-main-color)",
            backgroundColor: "transparent",
            borderWidth: 2,
          },
        }}
        marks={[
          { value: 0, label: "No entry" },
          { value: 2, label: "2h" },
          { value: 4, label: "4h" },
          { value: 6, label: "6h" },
          { value: 8, label: "8h" },
          { value: 10, label: "10h" },
        ]}
        data-cy="sleep-hour-slider"
      />
    </Box>
  );
}
