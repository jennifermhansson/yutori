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
  classNames={{
    root: "slider",
    track: "slider-track",
    bar: "slider-bar",
    thumb: "slider-thumb",
    mark: "slider-mark",
    markLabel: "slider-mark-label",
  }}
  thumbChildren={<Icons.Sleep size={16} />}
  min={0}
  max={12}
  step={1}
  value={sliderValue}
  onChange={onChange}
  size="md"
  thumbSize={26}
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
