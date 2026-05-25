import { Rating, Text } from "@mantine/core";

type Props = {
  value: number | null;
  onChange: (value: number | null) => void;
};

export default function SleepRating({ value, onChange }: Props) {
  return (
    <>
      <Text size="md" fw={500} mt="md" mb="md" className="text-center">
        How would you rate your sleep? <br />
      </Text>
      <Rating
        size={32}
        allowClear
        value={value ?? 0}
        onChange={(nextValue) => onChange(nextValue === 0 ? null : nextValue)}
        data-cy="sleep-rating"
      />
    </>
  );
}
