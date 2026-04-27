import dayjs from "dayjs";
import { useState } from "react";
import { Calendar } from "@mantine/dates";
import { Navbar } from "../components/Navbar";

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
       <h1 className="m-3 p-3">BR-logo</h1>
      <div className="bg-base w-full h-40 p-10"></div>
      <div className="m-10">
        <Calendar
          getDayProps={(date) => ({
            selected: selected.some((s) => dayjs(date).isSame(s, "date")),
            onClick: () => handleSelect(date),
          })}
        />
      </div>
      <Navbar />
    </div>
  );
};

export default MainCalender;
