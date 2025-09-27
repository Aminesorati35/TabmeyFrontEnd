import Image from "next/image";
import React from "react";

const About = () => {
  return (
    <div className="mt-20 flex flex-col justify-center items-center w-full md:w-[75%]  ">
      <section className="grid grid-col-1 sm:grid-cols-2 md:grid-cols-3 md:p-10 p-3 gap-5  ">
        {[1, 2, 3].map((el) => (
          <div key={el} className="flex flex-col gap-4  p-7 rounded-2xl shadow-md">
            <div className="flex  gap-5 items-center ">
              <div className="p-2 bg-[#eb998a] rounded-full">
                <Image
                  src="/Images/delivery.svg"
                  width={40}
                  height={40}
                  className="w-10"
                  alt=""
                />
              </div>
              <h1 className="text-2xl text-gray-400">Fastest Delivery</h1>
            </div>
            <p className="text-gray-500">
              Lorem ipsum dolor sit amet consectetur, adipisicing elit.{" "}
            </p>
          </div>
        ))}
      </section>
      <section className="grid grid-cols-1 xl:grid-cols-[50%_45%] mt-20 items-center md:p-10 p-3 gap-30    ">
        <div className="flex justify-end order-2 xl:order-1 ">
          <Image
            src="/Images/about1.png"
            width={1000}
            height={0}
            className="w-[100%] bg-red-600 hidden md:block"
            alt=""
          />
          <Image
            src="/Images/about.png"
            width={1000}
            height={0}
            className="w-[100%] bg-red-600 md:hidden"
            alt=""
          />
        </div>

        <div className="flex md:gap-5 gap-5 flex-col order-1 xl:order- ">
          <span className="font-bold text-3xl text-orange">
            Our Popular Restaurants
          </span>
          <span className=" md:text-9xl text-5xl font-bold">1000+</span>
          <span className="md:text-6xl text-4xl">Our Delicious Food</span>
          <p className="text-gray-400 ">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quis,
            nisi? Perferendis aliquam esse quae asperiores eaque!{" "}
          </p>
          <button
            type="button"
            className="text-white bg-gradient-to-br from-orange to-orange-400 md:w-1/2 cursor-pointer hover:bg-gradient-to-bl focus:ring-4 focus:outline-none   font-medium rounded-lg  px-5 py-4 text-center  mb-2"
          >
            Explore Menu
          </button>
        </div>
      </section>
    </div>
  );
};

export default About;
