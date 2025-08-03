import React from 'react';
import { motion } from 'framer-motion';
export const Equipment = () => {
  const equipment = [{
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    name: 'Cardio Zone',
    description: 'State-of-the-art treadmills, ellipticals, and cycling machines with integrated fitness tracking.'
  }, {
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    name: 'Free Weights',
    description: 'Comprehensive selection of dumbbells, barbells, and weight plates for strength training.'
  }, {
    image: 'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    name: 'Resistance Machines',
    description: 'Latest machine technology targeting specific muscle groups for efficient workouts.'
  }, {
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60',
    name: 'Functional Training',
    description: 'Dedicated area with kettlebells, medicine balls, TRX, and other functional equipment.'
  }];
  return <section id="equipment" className="py-20 bg-black">
      <div className="container mx-auto px-4">
        <motion.div className="text-center mb-16" initial={{
        opacity: 0,
        y: 20
      }} whileInView={{
        opacity: 1,
        y: 0
      }} viewport={{
        once: true
      }} transition={{
        duration: 0.7
      }}>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">OUR EQUIPMENT</h2>
          <div className="w-20 h-1 bg-yellow-500 mx-auto mb-8"></div>
          <p className="max-w-2xl mx-auto text-gray-400">
            We've invested in premium fitness equipment to ensure you get the
            most effective and safe workout experience.
          </p>
        </motion.div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {equipment.map((item, index) => <motion.div key={index} className="group relative overflow-hidden rounded-lg h-80" initial={{
          opacity: 0,
          y: 30
        }} whileInView={{
          opacity: 1,
          y: 0
        }} viewport={{
          once: true
        }} transition={{
          duration: 0.7,
          delay: index * 0.1
        }} whileHover={{
          scale: 1.03
        }}>
              <div className="absolute inset-0 bg-cover bg-center" style={{
            backgroundImage: `url(${item.image})`
          }}></div>
              <div className="absolute inset-0 bg-black bg-opacity-60 transition-opacity group-hover:bg-opacity-40"></div>
              <div className="absolute inset-0 flex flex-col justify-end p-6">
                <h3 className="text-xl font-bold mb-2">{item.name}</h3>
                <p className="text-gray-300 text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {item.description}
                </p>
              </div>
            </motion.div>)}
        </div>
      </div>
    </section>;
};