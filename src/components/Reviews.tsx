"use client"
import { motion } from "framer-motion"
import { StarIcon } from "lucide-react"

export const Reviews = () => {
  const reviews = [
    {
      name: "Sarah Johnson",
      image: "/placeholder.svg?height=200&width=200",
      stars: 5,
      text: "Joining this gym was the best decision I've made for my health. The trainers are incredibly knowledgeable and supportive. I've seen amazing results in just 3 months!",
    },
    {
      name: "Michael Chen",
      image: "/placeholder.svg?height=200&width=200",
      stars: 5,
      text: "The facilities are top-notch and always clean. I love the variety of classes offered and the community feel. It's not just a gym, it's a lifestyle change.",
    },
    {
      name: "Jessica Martinez",
      image: "/placeholder.svg?height=200&width=200",
      stars: 4,
      text: "As a beginner, I was intimidated at first, but the staff made me feel welcome from day one. The nutrition coaching has been a game-changer for my fitness journey.",
    },
  ]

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
    <section id="reviews" className="py-20 bg-gray-950 text-white">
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
          <h2 className="text-3xl md:text-4xl font-bold mb-4">MEMBER TESTIMONIALS</h2>
          <div className="w-20 h-1 bg-yellow-500 mx-auto mb-8"></div>
          <p className="max-w-2xl mx-auto text-gray-400">
            Don't just take our word for it. See what our members have to say about their experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              className="bg-gray-900 p-8 rounded-xl shadow-xl border border-gray-800
                         hover:bg-gray-800 hover:border-yellow-500 transition-all duration-300"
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
                amount: 0.2,
              }}
              transition={{
                duration: 0.5,
                delay: index * 0.1,
              }}
              whileHover={{
                y: -5, // Slightly less lift than pricing cards
                boxShadow: "0 10px 20px rgba(0,0,0,0.3)",
              }}
            >
              <div className="flex items-center mb-6">
                <img
                  src={review.image || "/placeholder.svg"}
                  alt={review.name}
                  className="w-20 h-20 rounded-full object-cover mr-4 border-2 border-yellow-500 flex-shrink-0"
                />
                <div>
                  <h3 className="font-bold text-xl text-white">{review.name}</h3>
                  <div className="flex mt-1">
                    {[...Array(5)].map((_, i) => (
                      <StarIcon
                        key={i}
                        className={`h-5 w-5 ${i < review.stars ? "text-yellow-500" : "text-gray-600"}`}
                        fill={i < review.stars ? "currentColor" : "none"}
                      />
                    ))}
                  </div>
                </div>
              </div>
              <p className="text-gray-300 italic leading-relaxed">"{review.text}"</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
