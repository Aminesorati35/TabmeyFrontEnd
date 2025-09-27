import React from 'react';

const Times = ({ selectedTime, setSelectedTime }) => {
  const hours = [];
  const intervals = ["00", "15", "30", "45"];

  for (let h = 18; h <= 23; h++) {
    intervals.forEach((min) => {
      const hour = `${String(h).padStart(2, '0')}:${min}`;
      hours.push(hour);
    });
  }

  return (
    <section
  className="w-full flex flex-nowrap overflow-x-auto gap-3 p-5"
>
  {hours.map((hour) => (
    <div
      key={hour}
      className={`min-w-[60px] p-1 rounded-[10px] text-lg font-semibold cursor-pointer border transition-all duration-200 text-center flex justify-center items-center ${
        selectedTime === hour
          ? 'bg-gradient-to-r from-amber-400 to-orange-500 text-white '
          : 'bg-white text-gray-700 border-gray-300 hover:border-blue-400'
      }`}
      onClick={() => setSelectedTime(hour)}
    >
      {hour}
    </div>
  ))}
</section>
  );
};

export default Times;
