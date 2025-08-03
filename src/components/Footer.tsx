import React from 'react';
import { motion } from 'framer-motion';
import { FacebookIcon, InstagramIcon, TwitterIcon, YoutubeIcon, ArrowUpIcon } from 'lucide-react';
export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };
  return <footer className="bg-black text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <h3 className="text-xl font-bold mb-4">
              <span className="text-yellow-500">FITNESS</span> CLUB
            </h3>
            <p className="text-gray-400 mb-4">
              Transforming lives through fitness since 2005. Our mission is to
              help you achieve your fitness goals in a supportive and motivating
              environment.
            </p>
            <div className="flex space-x-4">
              <motion.a href="#" whileHover={{
              y: -3
            }} className="text-gray-400 hover:text-white">
                <FacebookIcon className="h-5 w-5" />
              </motion.a>
              <motion.a href="#" whileHover={{
              y: -3
            }} className="text-gray-400 hover:text-white">
                <InstagramIcon className="h-5 w-5" />
              </motion.a>
              <motion.a href="#" whileHover={{
              y: -3
            }} className="text-gray-400 hover:text-white">
                <TwitterIcon className="h-5 w-5" />
              </motion.a>
              <motion.a href="#" whileHover={{
              y: -3
            }} className="text-gray-400 hover:text-white">
                <YoutubeIcon className="h-5 w-5" />
              </motion.a>
            </div>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-400 hover:text-white">
                  Home
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-400 hover:text-white">
                  Services
                </a>
              </li>
              <li>
                <a href="#equipment" className="text-gray-400 hover:text-white">
                  Equipment
                </a>
              </li>
              <li>
                <a href="#pricing" className="text-gray-400 hover:text-white">
                  Membership
                </a>
              </li>
              <li>
                <a href="#location" className="text-gray-400 hover:text-white">
                  Location
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Hours</h3>
            <ul className="space-y-2 text-gray-400">
              <li className="flex justify-between">
                <span>Monday - Friday:</span>
                <span>5:00 AM - 11:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Saturday:</span>
                <span>7:00 AM - 9:00 PM</span>
              </li>
              <li className="flex justify-between">
                <span>Sunday:</span>
                <span>7:00 AM - 9:00 PM</span>
              </li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Newsletter</h3>
            <p className="text-gray-400 mb-4">
              Subscribe to get the latest news and offers.
            </p>
            <form className="flex">
              <input type="email" placeholder="Your email" className="bg-zinc-800 px-4 py-2 flex-grow" />
              <button className="bg-yellow-500 text-black px-4 py-2 font-bold">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm mb-4 md:mb-0">
            © {new Date().getFullYear()} Fitness Club. All rights reserved.
          </p>
          <motion.button onClick={scrollToTop} className="bg-zinc-800 p-3 rounded-full" whileHover={{
          y: -3
        }}>
            <ArrowUpIcon className="h-5 w-5" />
          </motion.button>
        </div>
      </div>
    </footer>;
};