import React from "react";
import { Agbalumo } from "next/font/google";
import Image from "next/image";
const agbalumo = Agbalumo({
  subsets: ["latin"],
  weight: "400",
});
const Hero = () => {
  return (
    <>
      <main className="bg-orange mt-20 md:flex  justify-center items-center flex-col md:flex-row gap-5 w-full hidden    ">
        <section className=" flex  gap-5  w-[100%] md:w-1/2        ">
          <div className="flex flex-col gap-5 md:ml-20  p-2    ">
            <div
              className={`w-full flex flex-col justify-center items-center `}
            >
              <h1
                className={`text-center ${agbalumo.className} font-bold text-6xl md:text-8xl text-gray-100 `}
              >
                Reserve.
              </h1>
              <h1
                className={`text-center ${agbalumo.className} font-bold text-6xl md:text-8xl text-gray-100 `}
              >
                Pre-order.
              </h1>
              <h1
                className={`text-center ${agbalumo.className} font-bold text-6xl md:text-8xl text-gray-100 `}
              >
                Enjoy your meal.
              </h1>
              <p className="w-[80%] text-center text-gray-100  mt-8">
                Tablely makes it easy to reserve tables, pre-order meals, or get
                food delivered to your door — all from one platform.
              </p>
            </div>
            <div className=" flex justify-center items-center">
              <button className="border-white border-2 rounded-full p-3 px-20 mt-2 font-bold cursor-pointer text-gray-100 hover:bg-orange-400 transition duration-300">
                Get Started
              </button>
            </div>
          </div>
        </section>
        <section className=" flex justify-center md:justify-start items-center   w-[100%] md:w-1/3     ">
          <div className="bg-amber-500 h-160 w-100  flex justify-center items-center rounded-full  overflow-hidden">
            <div>
              <Image
                src="/Images/chef.png"
                width={400}
                height={10}
                className="w-100 "
                alt=""
              />
            </div>
          </div>
        </section>
      </main>
      <main className="bg-orange mt-20 flex  justify-center items-center flex-col md:flex-row gap-5 w-full py-6 md:hidden    ">
        <section className=" flex justify-center md:justify-start items-center   w-[100%] md:w-1/3     ">
          <div className="bg-amber-500 h-160 w-100  flex justify-center items-center rounded-full  overflow-hidden relative">
            <div className="">
              <Image
                src="/Images/chef.png"
                width={400}
                height={10}
                className="w-100 "
                alt=""
              />
            </div>
            <div className="bg-black w-full h-full absolute opacity-40"></div>
             <section className=" flex  gap-5  w-[100%] md:w-1/2 absolute       ">
            <div className="flex flex-col gap-5 md:ml-20  p-2     ">
              <div
                className={`w-full flex flex-col justify-center items-center `}
              >
                <h1
                  className={`text-center ${agbalumo.className} font-bold text-6xl md:text-8xl text-orange `}
                >
                  Reserve.
                </h1>
                <h1
                  className={`text-center ${agbalumo.className} font-bold text-6xl md:text-8xl text-orange `}
                >
                  Pre-order.
                </h1>
                <h1
                  className={`text-center ${agbalumo.className} font-bold text-6xl md:text-8xl text-orange `}
                >
                  Enjoy your meal.
                </h1>
                <p className="w-[80%] text-center text-orange-200  mt-8">
                  Tablely makes it easy to reserve tables, pre-order meals, or
                  get food delivered to your door — all from one platform.
                </p>
              </div>
              <div className=" flex justify-center items-center">
                <button className="border-white border-2 rounded-full p-3 px-20 mt-2 font-bold cursor-pointer text-gray-100 bg-gradient-to-l from-orange-400 to-orange transition duration-300">
                  Get Started
                </button>
              </div>
            </div>
          </section>
          </div>
        </section>
      </main>
    </>
  );
};

export default Hero;
