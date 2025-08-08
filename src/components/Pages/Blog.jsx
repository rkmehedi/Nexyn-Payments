import React from "react";
import blog1 from "../../assets/blog  (1).jpg";
import blog2 from "../../assets/blog  (2).jpg";
import blog3 from "../../assets/blog  (3).jpg";
import { Fade, Slide } from "react-awesome-reveal";

const Blog = () => {
  return (
    <div className="py-10 px-4 bg-[#F5EFFF] rounded-2xl shadow-md">
      <Slide>
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center text-gray-800">
          Latest from Our Blog
        </h2>
      </Slide>

      <p className="text-gray-600 max-w-2xl mx-auto mb-10 text-lg text-center overflow-hidden">
        <Fade delay={1e3} cascade damping={1e-1}>
          Stay updated with inspiring stories, hobby tips, and creative journeys
          from fellow enthusiasts.
        </Fade>
      </p>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[#FFF] shadow-lg rounded-lg overflow-hidden">
          <img src={blog1} alt="Blog" className="w-full h-80 object-cover" />
          <div className="p-6 text-left">
            <h3 className="text-3xl font-semibold text-[#e7717d] mb-2">
              How Creative Hobbies Boost Your Brain Power
            </h3>

            <p className="text-gray-700 text-sm">
              Engaging in creative hobbies like painting, music, or crafting not
              only brings joy but also improves cognitive function. Discover how
              hobbies help you focus, reduce stress, and promote personal
              growth. Even 30 minutes a day can lead to long-term benefits.
            </p>

            <button className="mt-4 px-6 py-2 bg-[#e7717d] text-white rounded-lg hover:bg-purple-700 transition">
              Keep Reading
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-8">
          <div className="bg-[#FFF] shadow-md rounded-lg overflow-hidden">
            <img
              src={blog2}
              alt="Blog 2"
              className="w-full h-48 object-cover"
            />
            <div className="p-4 text-left">
              <h3 className="text-2xl font-semibold text-[#e7717d] mb-2">
                Why Reading as a Hobby Is Making a Comeback
              </h3>
              <p className="text-gray-700 text-sm">
                More people are turning to books as a relaxing and enriching
                pastime. Here's why.
              </p>
            </div>
          </div>

          <div className="bg-[#FFF] shadow-md rounded-lg overflow-hidden">
            <img
              src={blog3}
              alt="Blog 3"
              className="w-full h-48 object-cover"
            />
            <div className="p-4 text-left">
              <h3 className="text-2xl font-semibold text-[#e7717d] mb-2">
                Why Singing is the Ultimate Stress Buster!
              </h3>
              <p className="text-gray-700 text-sm">
                Singing isn’t just fun — it’s therapeutic. Studies show that
                singing can reduce anxiety, improve mood, and boost your immune
                system.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
