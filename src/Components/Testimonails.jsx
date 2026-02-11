import { testimonialsData, assets } from "../assets/assets";
import { motion } from "framer-motion";

export default function Testimonails() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="container mx-auto py-16 lg:px-32 w-full overflow-hidden"
      id="Testimonials"
    >
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-5xl sm:text-4xl font-bold mb-2 text-center"
      >
        Customer{" "}
        <span className="underline underline-offset-4 decoration-2 font-light">
          Testimonials
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        viewport={{ once: true }}
        className="text-center text-gray-500 mb-12 max-w-md mx-auto"
      >
        Real Stories from Those Who Found Home with Us
      </motion.p>

      {/* Cards */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: 0.2,
            },
          },
        }}
        className="flex flex-wrap justify-center gap-8"
      >
        {testimonialsData.map((testimonial, index) => (
          <motion.div
            key={index}
            variants={{
              hidden: { opacity: 0, y: 60 },
              visible: { opacity: 1, y: 0 },
            }}
            whileHover={{ y: -10, scale: 1.03 }}
            transition={{ duration: 0.4 }}
            className="max-w-[340px] bg-white shadow-lg hover:shadow-2xl rounded-xl px-8 py-12 text-center"
          >
            <motion.img
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              transition={{ delay: 0.2 }}
              viewport={{ once: true }}
              className="w-20 h-20 rounded-full mx-auto mb-4"
              src={testimonial.image}
              alt={testimonial.alt}
            />

            <h2 className="text-xl text-gray-700 font-medium">
              {testimonial.name}
            </h2>

            <p className="text-gray-500 mb-4 text-sm">
              {testimonial.title}
            </p>

            <div className="flex justify-center gap-1 text-red-500 mb-4">
              {Array.from({ length: testimonial.rating }, (_, i) => (
                <motion.img
                  key={i}
                  src={assets.star_icon}
                  alt=""
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  viewport={{ once: true }}
                />
              ))}
            </div>

            <p className="text-gray-600">
              {testimonial.text}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </motion.div>
  );
}
