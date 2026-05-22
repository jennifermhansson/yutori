import { Rating, Text } from "@mantine/core";

type Props = {
  value: number;
  onChange: (value: number) => void;
};

export default function SleepRating({ value, onChange }: Props) {
  return (
    <>
      <Text
        size="md"
        fw={500}
        mt="md"
        mb="md"
        className="text-center"
      >
        How would you rate your sleep? <br />
      </Text>
      <Rating
        size={32}
        value={value}
        onChange={onChange}
        data-cy="sleep-rating"
      />
    </>
  );
}
