import { Rating, Text } from "@mantine/core";

type Props = {
  value: number | null;
  onChange: (value: number | null) => void;
};

export default function SleepRating({ value, onChange }: Props) {
  const ratingValue = value ?? undefined;
  return (
    <>
      <Text size="md" fw={500} mt="md" mb="md" className="text-center">
        How would you rate your sleep? <br />
      </Text>
      <Rating
        size={32}
        allowClear
        value={ratingValue}
        onChange={onChange}
        data-cy="sleep-rating"
      />
    </>
  );
}
