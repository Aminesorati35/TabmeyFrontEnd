import React from "react";
import Singlemenu from "./Singlemenu";
import SectionName from "./mini_components/SectionName";

const Menus = () => {
  return (
    <div className="flex justify-center flex-col items-center mt-20 w-full md:w-[80%] ">

      <SectionName label="Popular Food"/>
      <section className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  md:px-20 md:p-10 p-2 mt-12  gap-10  ">
        {[1, 2, 3, 4, 5, 6].map((el,i) => {
            const isMiddle = (i%3===1)
          return (
            <Singlemenu key={i} isMiddle={isMiddle}/>
          )
        })}
      </section>
    </div>
  );
};

export default Menus;
