import React from "react";
import DateConverter from "./DateConverter";

const Dates = ({ selectedDate, setSelectedDate }) => {
  const generateDates = () => {
    const today = new Date();
    const dates = [];

    for (let i = 0; i <= 11; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);

      const formatted = date.toISOString().split("T")[0]; // 'YYYY-MM-DD'
      dates.push(formatted);
    }

    return dates;
  };

  const dates = generateDates();
  console.log(dates)

  return (
    <div className="grid grid-cols-3  2xl:grid-cols-4 2xl:gap-x-5 gap-x-3 gap-y-3 justify-cente mb-3">
      {dates.map((date) => (
        <button
          key={date}
          onClick={() => setSelectedDate(date)}
          className={` w-30 xl:w-36 h-12 rounded-2xl border transition duration-300 text-sm cursor-pointer font-semibold capitalize ${
            selectedDate === date
              ? "bg-gradient-to-r from-amber-400 to-orange-500 text-white "
              : "bg-white text-gray-700 border-gray-300"
          }`}
        >
          <DateConverter selectedDate={date} />
        </button>
      ))}
    </div>
  );
};

export default Dates;