import Navbar from "./Navbar";
import { motion } from "framer-motion";

export default function Header() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="min-h-screen mb-4 bg-cover bg-center flex items-center w-full overflow-hidden"
      style={{ backgroundImage: "url('/header_img.png')" }}
      id="Header"
    >
      <Navbar />

      <div className="container text-center mx-auto px-6 md:px-20 lg:px-32 text-white">

        {/* Heading Animation */}
        <motion.h2
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-5xl sm:text-6xl md:text-[82px] inline-block max-w-3xl font-semibold pt-20"
        >
          Explore homes that fit your dreams
        </motion.h2>

        {/* Buttons Animation */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.3,
                delayChildren: 0.5,
              },
            },
          }}
          className="space-x-6 mt-16"
        >
          <motion.a
            href="#Projects"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0 },
            }}
            className="border border-white px-8 py-3 rounded"
          >
            Projects
          </motion.a>

          <motion.a
            href="#Contact"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0 },
            }}
            className="bg-blue-500 px-8 py-3 rounded"
          >
            Contact Us
          </motion.a>
        </motion.div>

      </div>
    </motion.div>
  );
}
