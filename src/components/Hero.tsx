"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { ChevronLeftIcon, ChevronRightIcon } from "lucide-react"

interface Slide {
  id: number
  backgroundImage: string
  heading1: string
  heading2: string
  heading3: string
  paragraph: string
  button1Text: string
  button1Link: string
  button2Text: string
  button2Link: string
}

const slides: Slide[] = [
  {
    id: 1,
    backgroundImage: "https://images.pexels.com/photos/1552249/pexels-photo-1552249.jpeg",
    heading1: "REACH YOUR LIMITS",
    heading2: "AND GET TO THE",
    heading3: "NEXT LEVEL",
    paragraph:
      "Transform your body and mind with our state-of-the-art facilities, expert trainers, and supportive community. Take the first step towards a healthier, stronger you today.",
    button1Text: "LEARN MORE",
    button1Link: "#",
    button2Text: "JOIN NOW",
    button2Link: "#",
  },
  {
    id: 2,
    backgroundImage: "https://images.pexels.com/photos/2294361/pexels-photo-2294361.jpeg",
    heading1: "TRAIN HARDER",
    heading2: "ACHIEVE MORE",
    heading3: "BE STRONGER",
    paragraph:
      "Our personalized training programs are designed to push your boundaries and help you achieve your fitness goals. Experience the difference with dedicated coaching and cutting-edge equipment.",
    button1Text: "VIEW PROGRAMS",
    button1Link: "#",
    button2Text: "BOOK A SESSION",
    button2Link: "#",
  },
  {
    id: 3,
    backgroundImage: "https://images.pexels.com/photos/841130/pexels-photo-841130.jpeg",
    heading1: "EMPOWER YOURSELF",
    heading2: "WITH OUR",
    heading3: "COMMUNITY",
    paragraph:
      "Join a vibrant community of fitness enthusiasts. Share your journey, get motivated, and celebrate successes together in an encouraging and supportive environment.",
    button1Text: "EXPLORE COMMUNITY",
    button1Link: "#",
    button2Text: "SIGN UP FOR EVENTS",
    button2Link: "#",
  },
]

export const Hero = () => {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0)
  const currentSlide = slides[currentSlideIndex]

  const handleNext = () => {
    setCurrentSlideIndex((prevIndex) => (prevIndex + 1) % slides.length)
  }

  const handlePrev = () => {
    setCurrentSlideIndex((prevIndex) => (prevIndex - 1 + slides.length) % slides.length)
  }

  return (
    <section className="relative w-full h-screen bg-black overflow-hidden text-white">
      <AnimatePresence initial={false}>
        <motion.div
          key={currentSlide.id}
          className="absolute inset-0 bg-cover bg-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          style={{
            backgroundImage: `url('${currentSlide.backgroundImage}')`,
            backgroundBlendMode: "overlay",
            backgroundColor: "rgba(0,0,0,0.4)",
          }}
        ></motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4 md:px-12 z-10">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id + "-content"} // Unique key for content to trigger re-animation
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col items-center"
          >
            <motion.h1
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-4 tracking-wider"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {currentSlide.heading1}
            </motion.h1>
            <motion.h2
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 tracking-wider"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              {currentSlide.heading2}
            </motion.h2>
            <motion.h2
              className="text-4xl md:text-6xl lg:text-7xl font-bold mb-8 tracking-wider"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              {currentSlide.heading3}
            </motion.h2>
            <motion.p
              className="text-gray-300 max-w-2xl mb-10"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
            >
              {currentSlide.paragraph}
            </motion.p>
            <motion.div
              className="flex flex-col sm:flex-row gap-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <button className="px-10 py-4 border-2 border-white text-white font-bold hover:bg-white hover:text-black transition-colors duration-300">
                {currentSlide.button1Text}
              </button>
              <button className="px-10 py-4 bg-yellow-500 text-black font-bold hover:bg-yellow-400 transition-colors duration-300">
                {currentSlide.button2Text}
              </button>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="absolute bottom-10 left-0 right-0 flex justify-between items-center px-10 z-20">
        <div className="flex items-center">
          <button
            onClick={handlePrev}
            className="mr-4 bg-black bg-opacity-50 p-2 rounded-full text-white hover:bg-opacity-70 transition-colors"
            aria-label="Previous slide"
          >
            <ChevronLeftIcon className="h-6 w-6" />
          </button>
          <button
            onClick={handleNext}
            className="bg-black bg-opacity-50 p-2 rounded-full text-white hover:bg-opacity-70 transition-colors"
            aria-label="Next slide"
          >
            <ChevronRightIcon className="h-6 w-6" />
          </button>
          <div className="ml-4 flex items-center text-white">
            <span className="font-bold">{(currentSlideIndex + 1).toString().padStart(2, "0")}</span>
            <div className="w-16 h-1 bg-yellow-500 mx-2"></div>
            <span className="text-gray-400">{slides.length.toString().padStart(2, "0")}</span>
          </div>
        </div>
        <div className="flex items-center text-white">
          <span className="mr-2 text-gray-400">SOCIAL</span>
          <div className="w-10 h-1 bg-yellow-500 mr-2"></div>
          <div className="flex space-x-4">
            <a href="#" className="hover:text-yellow-500" aria-label="Facebook">
              f
            </a>
            <a href="#" className="hover:text-yellow-500" aria-label="Instagram">
              IG
            </a>
            <a href="#" className="hover:text-yellow-500" aria-label="Twitter">
              T
            </a>
            <a href="#" className="hover:text-yellow-500" aria-label="Email">
              @
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
