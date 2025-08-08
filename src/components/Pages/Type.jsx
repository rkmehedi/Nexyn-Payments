import React from "react";
import { Typewriter } from "react-simple-typewriter";

const Type = () => {
  const handleType = (count) => {
    console.log(`Typing word index: ${count}`);
  };

  const handleDone = () => {
    console.log("Done after 5 loops!");
  };

  return (
    <div className=" my-10 bg-[#F5EFFF] rounded-2xl shadow-md">
      <div className=" flex flex-col justify-center items-center  font-sans py-5">
        <h1 className="text-4xl font-medium text-gray-800 mb-8 text-center">
          Discover your passions with Nexz Hobby
        </h1>
        <h3>We are working with:</h3>
        <span className="text-3xl font-bold text-[#e7717d]">
          <Typewriter
            words={[
              "Drawing & Painting",
              "Photography",
              "Video Gaming",
              "Fishing",
              "Running",
              "Cooking",
              "Reading",
              "Writing",
            ]}
            loop={0}
            cursor
            cursorStyle="_"
            typeSpeed={80}
            deleteSpeed={50}
            delaySpeed={1200}
            onLoopDone={handleDone}
            onType={handleType}
          />
        </span>
      </div>
    </div>
  );
};

export default Type;
