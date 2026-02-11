import { assets } from "../assets/assets";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="pt-16 px-6 md:px-20 lg:px-32 bg-gray-900 w-full overflow-hidden"
      id="Footer"
    >
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          hidden: {},
          visible: {
            transition: { staggerChildren: 0.3 },
          },
        }}
        className="container mx-auto flex flex-col md:flex-row justify-between items-start gap-10"
      >
        {/* Left Section */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 },
          }}
          className="w-full md:w-1/3"
        >
          <motion.img
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            src={assets.logo_dark}
            alt=""
          />

          <p className="text-gray-400 mt-4 leading-relaxed">
            Building trust through quality construction and innovative design.
            Our mission is to create homes that reflect your lifestyle and stand
            the test of time.
          </p>
        </motion.div>

        {/* Company Links */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 },
          }}
        >
          <h3 className="text-white text-lg font-bold mb-4">Company</h3>

          <ul className="flex flex-col gap-2 text-gray-400">
            {["Home", "About", "Projects", "Testimonials"].map(
              (item, index) => (
                <motion.a
                  key={index}
                  href={`#${item}`}
                  whileHover={{ x: 8 }}
                  className="hover:text-white transition"
                >
                  {item}
                </motion.a>
              )
            )}
          </ul>
        </motion.div>

        {/* Contact Section */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 },
          }}
        >
          <h3 className="text-white text-lg font-bold mb-4">
            Contact Us
          </h3>

          <p className="text-gray-400 mb-2">
            123 Main Street, City, Country
          </p>
          <p className="text-gray-400 mb-2">
            Phone: (123) 456-7890
          </p>
          <p className="text-gray-400 mb-2">
            Email: contact@dreamhomes.com
          </p>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
