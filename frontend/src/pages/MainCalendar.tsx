import dayjs from "dayjs";
import { useState } from "react";
import { Calendar } from "@mantine/dates";

const MainCalender = () => {
  const [selected, setSelected] = useState<string[]>([]);
  const handleSelect = (date: string) => {
    const isSelected = selected.some((s) => dayjs(date).isSame(s, "date"));
    if (isSelected) {
      setSelected((current) =>
        current.filter((d) => !dayjs(d).isSame(date, "date")),
      );
    } else if (selected.length < 3) {
      setSelected((current) => [...current, date]);
    }
  };

  return (
    <div>
      <div className="bg-base w-full h-40 p-10"></div>
      <div className="m-10">
        <Calendar
          getDayProps={(date) => ({
            selected: selected.some((s) => dayjs(date).isSame(s, "date")),
            onClick: () => handleSelect(date),
          })}
        />
      </div>
    </div>
  );
};

export default MainCalender;
