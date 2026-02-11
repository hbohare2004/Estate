import { assets, projectsData } from "../assets/assets";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Project() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [cardToShow, setCardToShow] = useState(1);

  const newProject = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % projectsData.length);
  };

  const prevProject = () => {
    setCurrentIndex((prevIndex) =>
      prevIndex === 0 ? projectsData.length - 1 : prevIndex - 1
    );
  };

  useEffect(() => {
    const updateCardToShow = () => {
      if (window.innerWidth >= 1024) {
        setCardToShow(projectsData.length);
      } else {
        setCardToShow(1);
      }
    };
    updateCardToShow();
    window.addEventListener("resize", updateCardToShow);
    return () => window.removeEventListener("resize", updateCardToShow);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="container mx-auto py-12 px-6 md:px-20 lg:px-32 my-20 w-full overflow-hidden"
      id="Projects"
    >
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-5xl sm:text-4xl font-bold mb-2 text-center"
      >
        Projects{" "}
        <span className="underline underline-offset-4 decoration-2 font-light">
          Completed
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        viewport={{ once: true }}
        className="text-center text-gray-500 mb-8 max-w-md mx-auto"
      >
        Crafting Spaces, Building Legacies – Explore Our Portfolio
      </motion.p>

      {/* Slider Buttons */}
      <div className="flex justify-end items-center mb-8">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={prevProject}
          className="p-3 bg-gray-200 rounded mr-2"
        >
          <img src={assets.left_arrow} alt="Previous" />
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={newProject}
          className="p-3 bg-gray-200 rounded"
        >
          <img src={assets.right_arrow} alt="Next" />
        </motion.button>
      </div>

      {/* Projects Slider */}
      <div className="overflow-hidden">
        <motion.div
          className="flex gap-8"
          animate={{
            x: `-${(currentIndex * 100) / cardToShow}%`,
          }}
          transition={{ duration: 0.6 }}
        >
          {projectsData.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.03 }}
              className="relative flex-shrink-0 w-full sm:w-1/4"
            >
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-auto mb-14 rounded-lg"
              />

              <div className="absolute left-0 right-0 bottom-5 flex justify-center">
                <div className="inline-block bg-white w-3/4 px-4 py-2 shadow-lg rounded">
                  <h2 className="text-lg font-semibold text-gray-800">
                    {project.title}
                  </h2>

                  <p className="text-gray-500 text-sm">
                    {project.price} <span className="px-1">|</span>{" "}
                    {project.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </motion.div>
  );
}
