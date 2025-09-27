import React from "react";
import SectionName from "./mini_components/SectionName";
import Image from "next/image";

const Feedbacks = () => {
  return (
    <div className="flex justify-center items-center flex-col mt-30 w-full md:w-[75%] mb-30">
      <SectionName label="Our Happy Client Says" />
      <main className="grid grid-cols-1  md:grid-cols-2 mt-20 items-center p-5 md:p-0">
        <section className=" relative md:flex justify-center hidden ">
          <div className="bg-orange rounded-full w-120 h-120 flex justify-center items-center   ">
            <div className=" w-110 flex justify-center items-center   ">
              <Image
                src="/Images/chef1.png"
                width={10000}
                height={0}
                className="ml-40 w-full"
                alt=""
              />{" "}
            </div>
          </div>
          <div className="absolute w-8 h-8 rounded-full bg-orange right-30" />
          <div className="absolute w-8 h-8 rounded-full bg-orange bottom-0 right-30" />
          <div className="absolute w-8 h-8 rounded-full bg-orange left-30" />
          <div className="absolute w-8 h-8 rounded-full bg-orange bottom-0 left-30" />
        </section>
        <section className="flex flex-col gap-12 items-center ">
          <div className="flex flex-col md:flex-row justify-center items-center gap-2 md:gap-12 shadow-md  shadow-orange p-4 px-9 rounded-2xl">
            <div className="flex gap-2">
              {[1, 2, 3, 4].map((el) => (
                <Image width={200} height={20}
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  className="w-12 h-12 object-cover rounded-full"
                  alt=""
                  key={el}
                />
              ))}
            </div>
            <div>
              <h1 className="text-2xl font-bold text-[#4F2C97]">
                Our Reviewer
              </h1>
            </div>
          </div>
          <div className="flex flex-col items-center gap-7 p-5 shadow-2xl shadow-orange rounded-2xl">
            <p className="md:w-[70%] w-[90%] text-center text-gray-600 ">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Beatae
              tenetur fuga sit quam a? Distinctio illum cumque tempora corporis.
              Inventore dolorem reiciendis sint error pariatur, libero enim
              repellat similique molestiae.
            </p>
            <div className="flex gap-4">
              <div>
                <Image width={300} height={0}
                  src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  className="w-30 h-30 object-cover rounded-full"
                  alt=""
                />
              </div>
              <div className="flex flex-col gap-2 justify-center">
                <h1 className="text-2xl font-bold text-[#4F2C97]">
                  Olivie Fernando
                </h1>
                <p className="text-gray-600">Olivie Fernando</p>
                <div className="flex gap-2">
                  <div className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((el) => (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 640 640"
                        className="w-5 fill-current text-yellow-400"
                        key={el}
                      >
                        <path d="M341.5 45.1C337.4 37.1 329.1 32 320.1 32C311.1 32 302.8 37.1 298.7 45.1L225.1 189.3L65.2 214.7C56.3 216.1 48.9 222.4 46.1 231C43.3 239.6 45.6 249 51.9 255.4L166.3 369.9L141.1 529.8C139.7 538.7 143.4 547.7 150.7 553C158 558.3 167.6 559.1 175.7 555L320.1 481.6L464.4 555C472.4 559.1 482.1 558.3 489.4 553C496.7 547.7 500.4 538.8 499 529.8L473.7 369.9L588.1 255.4C594.5 249 596.7 239.6 593.9 231C591.1 222.4 583.8 216.1 574.8 214.7L415 189.3L341.5 45.1z" />
                      </svg>
                    ))}
                  </div>
                  <span className="flex text-gray-600">4.8/5</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Feedbacks;
