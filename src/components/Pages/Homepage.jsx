import React from "react";
import Herosection from "./Herosection";
import FeaturedGroups from "./FeaturedGroups";
import Type from "./type";
import Success from "./Success";
import Blog from "./Blog";
import Motiv from "./Motiv";

const Homepage = () => {
  return (
    <div className="min-h-[70vh]">
      <Herosection />
      <Type />
      <FeaturedGroups />
      <Blog />

      <Motiv />
      <Success />
    </div>
  );
};

export default Homepage;
