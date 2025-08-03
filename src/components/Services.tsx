"use client"
import { motion } from "framer-motion"
import { Dumbbell, Heart, Users, Calendar } from "lucide-react"

export const Services = () => {
  const services = [
    {
      icon: <Dumbbell className="h-12 w-12 text-yellow-500" />,
      title: "Personal Training",
      description:
        "One-on-one sessions with expert trainers tailored to your specific goals and fitness level.",
      link: "#",
    },
    {
      icon: <Users className="h-12 w-12 text-yellow-500" />,
      title: "Group Classes",
      description:
        "High-energy group workouts including HIIT, cycling, yoga, and more for all fitness levels.",
      link: "#",
    },
    {
      icon: <Heart className="h-12 w-12 text-yellow-500" />,
      title: "Nutrition Coaching",
      description:
        "Personalized nutrition plans and coaching to complement your fitness routine.",
      link: "#",
    },
    {
      icon: <Calendar className="h-12 w-12 text-yellow-500" />,
      title: "Fitness Assessment",
      description:
        "Comprehensive fitness evaluations to track your progress and optimize your workouts.",
      link: "#",
    },
  ]

  const containerVariants = {
    hidden: {
      opacity: 0,
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: {
      y: 50,
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  }

  return (
    <section id="services" className="py-20 bg-gray-950 text-white">
      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">OUR SERVICES</h2>
          <div className="w-20 h-1 bg-yellow-500 mx-auto mb-8"></div>
          <p className="max-w-2xl mx-auto text-gray-400">
            We offer a comprehensive range of fitness services designed to help you achieve your health and wellness goals.
          </p>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="bg-gray-900 p-8 rounded-lg text-center border border-gray-800 shadow-xl hover:bg-gray-800 hover:border-yellow-500 transition-all duration-300 group"
              variants={itemVariants}
            >
              <div className="flex justify-center mb-6 transition-transform duration-300 group-hover:scale-110">
                {service.icon}
              </div>
              <h3 className="text-xl font-bold mb-4 text-white">{service.title}</h3>
              <p className="text-gray-400 mb-6">{service.description}</p>
              <a
                href={service.link}
                className="inline-block w-full px-4 py-2 border border-yellow-500 text-yellow-500 font-medium rounded-md text-sm hover:bg-yellow-500 hover:text-black transition-colors"
              >
                Learn More
              </a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
