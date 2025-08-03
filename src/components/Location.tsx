"use client"
import { motion } from "framer-motion"
import { MapPinIcon, ClockIcon, PhoneIcon, MailIcon } from "lucide-react"

export const Location = () => {
  return (
    <section id="location" className="py-20 bg-gray-950 text-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            duration: 0.7,
          }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">FIND US</h2>
          <div className="w-20 h-1 bg-yellow-500 mx-auto mb-8"></div>
          <p className="max-w-2xl mx-auto text-gray-400">
            Visit our state-of-the-art facility or get in touch with us today.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            className="relative bg-gray-900 rounded-xl overflow-hidden h-96 shadow-xl border border-gray-800"
            initial={{
              opacity: 0,
              x: -30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.7,
            }}
          >
            {/* Abstract "equipment" or energy visuals */}
            <motion.div
              className="absolute inset-0 flex items-center justify-center z-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
            >
              <div className="absolute w-3/4 h-3/4 rounded-full bg-yellow-500 opacity-10 blur-3xl animate-pulse-slow"></div>
              <div className="absolute w-1/2 h-1/2 rounded-full bg-yellow-500 opacity-5 blur-3xl animate-pulse-fast"></div>
            </motion.div>

            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.215150395953!2d-73.98784542404045!3d40.75798833646708!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c25855c6480299%3A0x55194ec5a1ae072e!2sTimes%20Square!5e0!3m2!1sen!2sus!4v1687307560387!5m2!1sen!2sus"
              width="100%"
              height="100%"
              style={{
                border: 0,
                position: "relative", // Ensure iframe is above the abstract elements
                zIndex: 1,
              }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Gym Location"
            ></iframe>
          </motion.div>

          <motion.div
            className="bg-gray-900 rounded-xl p-8 shadow-xl border border-gray-800"
            initial={{
              opacity: 0,
              x: 30,
            }}
            whileInView={{
              opacity: 1,
              x: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.7,
            }}
          >
            <h3 className="text-2xl font-bold mb-6 text-white">Contact Information</h3>
            <div className="space-y-6">
              <div className="flex items-start">
                <MapPinIcon className="h-6 w-6 text-yellow-500 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-lg mb-1 text-white">Address</h4>
                  <p className="text-gray-400">
                    123 Fitness Street
                    <br />
                    New York, NY 10001
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <ClockIcon className="h-6 w-6 text-yellow-500 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-lg mb-1 text-white">Hours</h4>
                  <p className="text-gray-400">
                    Monday - Friday: 5:00 AM - 11:00 PM
                    <br />
                    Saturday - Sunday: 7:00 AM - 9:00 PM
                  </p>
                </div>
              </div>
              <div className="flex items-start">
                <PhoneIcon className="h-6 w-6 text-yellow-500 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-lg mb-1 text-white">Phone</h4>
                  <p className="text-gray-400">(555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-start">
                <MailIcon className="h-6 w-6 text-yellow-500 mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h4 className="font-bold text-lg mb-1 text-white">Email</h4>
                  <p className="text-gray-400">info@fitnessclub.com</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      {/* Add keyframes for pulse animations in global CSS or a style tag if not using a CSS-in-JS solution */}
      <style jsx global>{`
        @keyframes pulse-slow {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.1;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.2;
          }
        }
        @keyframes pulse-fast {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.05;
          }
          50% {
            transform: scale(1.2);
            opacity: 0.1;
          }
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s infinite ease-in-out;
        }
        .animate-pulse-fast {
          animation: pulse-fast 3s infinite ease-in-out;
        }
      `}</style>
    </section>
  )
}
