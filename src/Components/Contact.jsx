import { motion } from "framer-motion";

export default function Contact() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="container mx-auto py-16 px-6 lg:px-32 w-full overflow-hidden"
      id="Contact"
    >
      {/* Heading */}
      <motion.h1
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-4xl sm:text-5xl font-bold mb-4 text-center"
      >
        Contact{" "}
        <span className="underline underline-offset-4 decoration-2 font-light">
          Us
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        viewport={{ once: true }}
        className="text-center text-gray-500 mb-10 max-w-md mx-auto"
      >
        Get in touch with us. Let’s build your dream home together!
      </motion.p>

      {/* Contact Form */}
      <motion.form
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
        className="max-w-xl mx-auto text-gray-600 space-y-6"
      >
        <div className="flex flex-col md:flex-row gap-4">

          {/* Name Field */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0 },
            }}
            className="w-full text-left"
          >
            <label className="text-sm font-medium">Your Name</label>
            <input
              className="w-full border border-gray-300 rounded-lg py-2 px-4 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="text"
              name="Name"
              placeholder="Your Name"
              required
            />
          </motion.div>

          {/* Email Field */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 40 },
              visible: { opacity: 1, y: 0 },
            }}
            className="w-full text-left"
          >
            <label className="text-sm font-medium">Your Email</label>
            <input
              className="w-full border border-gray-300 rounded-lg py-2 px-4 mt-1 focus:outline-none focus:ring-2 focus:ring-blue-400"
              type="email"
              name="Email"
              placeholder="Your Email"
              required
            />
          </motion.div>

        </div>

        {/* Message */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 },
          }}
          className="text-left"
        >
          <label className="text-sm font-medium">Message</label>
          <textarea
            className="w-full border border-gray-300 rounded-lg py-2 px-4 mt-1 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-blue-400"
            name="Message"
            placeholder="Your Message"
            required
          ></textarea>
        </motion.div>

        {/* Button */}
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 40 },
            visible: { opacity: 1, y: 0 },
          }}
          className="text-center"
        >
          <motion.button
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="bg-blue-600 text-white px-8 py-2 rounded-full hover:bg-blue-700 transition"
          >
            Send Message
          </motion.button>
        </motion.div>

      </motion.form>
    </motion.div>
  );
}
