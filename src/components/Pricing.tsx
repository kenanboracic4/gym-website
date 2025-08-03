"use client"
import { motion } from "framer-motion"
import { CheckIcon } from "lucide-react"

export const Pricing = () => {
  const plans = [
    {
      name: "Basic",
      price: "$29",
      period: "per month",
      description: "Perfect for beginners to kickstart their fitness journey.",
      features: [
        "Gym access (6AM - 10PM)",
        "Basic fitness assessment",
        "Access to group classes",
        "Locker room access",
      ],
      isPopular: false,
      buttonText: "Choose Plan",
    },
    {
      name: "Premium",
      price: "$59",
      period: "per month",
      description: "Our most popular plan for dedicated fitness enthusiasts.",
      features: [
        "24/7 gym access",
        "Complete fitness assessment",
        "Unlimited group classes",
        "1 personal training session/month",
        "Nutrition consultation",
      ],
      isPopular: true,
      buttonText: "Choose Plan",
    },
    {
      name: "Elite",
      price: "$99",
      period: "per month",
      description: "For serious athletes seeking peak performance.",
      features: [
        "24/7 gym access",
        "Advanced fitness assessment",
        "Unlimited group classes",
        "4 personal training sessions/month",
        "Custom nutrition plan",
        "Recovery services access",
      ],
      isPopular: false,
      buttonText: "Choose Plan",
    },
  ]

  return (
    <section id="pricing" className="py-20 bg-gray-950 text-white">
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">MEMBERSHIP PLANS</h2>
          <div className="w-20 h-1 bg-yellow-500 mx-auto mb-8"></div>
          <p className="max-w-2xl mx-auto text-gray-400">
            Choose the perfect membership plan that fits your fitness goals and budget.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              className={`relative bg-gray-900 rounded-xl overflow-hidden shadow-lg border border-gray-800
                         ${plan.isPopular ? "ring-2 ring-yellow-500 border-yellow-500" : ""}
                         flex flex-col`} // Added flex-col for consistent height
              initial={{
                opacity: 0,
                y: 30,
              }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              viewport={{
                once: true,
                amount: 0.2, // Trigger animation when 20% of component is in view
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              whileHover={{
                y: -10,
                boxShadow: plan.isPopular ? "0 15px 30px rgba(252, 211, 77, 0.2)" : "0 10px 20px rgba(0,0,0,0.3)", // Enhanced shadow on hover
              }}
            >
              {plan.isPopular && (
                <div className="absolute top-0 right-0 bg-yellow-500 text-black px-4 py-1 rounded-bl-lg font-bold text-xs uppercase tracking-wider">
                  MOST POPULAR
                </div>
              )}
              <div className="p-8 flex-grow">
                {" "}
                {/* flex-grow to push button to bottom */}
                <h3 className="text-3xl font-bold mb-2 text-white">{plan.name}</h3>
                <p className="text-gray-400 mb-6">{plan.description}</p>
                <div className="mb-8">
                  <span className="text-5xl font-extrabold text-yellow-500">{plan.price}</span>
                  <span className="text-gray-400 ml-2 text-lg">{plan.period}</span>
                </div>
                <ul className="mb-8 space-y-4">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start">
                      <CheckIcon className="h-5 w-5 text-yellow-500 mr-3 flex-shrink-0" />
                      <span className="text-gray-300 text-lg">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="p-8 pt-0">
                {" "}
                {/* Padding for the button */}
                <button
                  className={`w-full py-4 font-bold rounded-lg text-lg
                             ${
                               plan.isPopular
                                 ? "bg-yellow-500 text-black hover:bg-yellow-400"
                                 : "bg-gray-800 text-white hover:bg-gray-700 border border-gray-700"
                             }
                             transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:ring-offset-2 focus:ring-offset-gray-900`}
                >
                  {plan.buttonText}
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
