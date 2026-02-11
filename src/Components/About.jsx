import { assets } from "../assets/assets";
import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="flex flex-col items-center justify-center container mx-auto p-14 md:px-20 lg:px-32 w-full overflow-hidden"
      id="About"
    >
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-2xl sm:text-4xl font-bold mb-2"
      >
        About{" "}
        <span className="underline underline-offset-4 decoration-1 font-light">
          Our Brand
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        viewport={{ once: true }}
        className="text-gray-500 max-w-80 text-center mb-8"
      >
        Passionate About Properties, Dedicated to Your Vision
      </motion.p>

      <div className="flex flex-col md:flex-row items-center md:items-start md:gap-20">
        
        {/* Image Animation */}
        <motion.img
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          src={assets.brand_img}
          alt=""
          className="w-full sm:w-1/2 max-w-lg"
        />

        {/* Content Side */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex flex-col items-center md:items-start mt-10 text-gray-600"
        >
          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-6 md:gap-10 w-full xl:pr-28">
            {[
              { number: "10+", text: "Years of Excellence" },
              { number: "12+", text: "Projects Completed" },
              { number: "20+", text: "Mn. Sq. Ft. Delivered" },
              { number: "25+", text: "Ongoing Projects" },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2 }}
                viewport={{ once: true }}
              >
                <p className="text-4xl font-bold text-gray-800">
                  {item.number}
                </p>
                <p>{item.text}</p>
              </motion.div>
            ))}
          </div>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            viewport={{ once: true }}
            className="my-10 max-w-lg"
          >
            With years of industry expertise, we deliver high-quality developments that stand the test of time. Our goal is to create spaces where families grow and memories are made.

          </motion.p>

          {/* Button */}
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-600 text-white px-8 py-2 rounded"
          >
            Learn more
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  );
}
