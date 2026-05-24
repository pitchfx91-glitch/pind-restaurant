import { Link } from 'react-router-dom';
import { Phone, Clock, MapPin, Star, ChefHat, Users, Shield, Flame, UtensilsCrossed, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function HomePage() {

  const featuredDishes = [
    {
      name: 'Chicken Karahi',
      price: 'PKR 1,200',
      description: 'Traditional spicy chicken karahi cooked in authentic style',
      image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500',
      spice: 3,
    },
    {
      name: 'Mutton Biryani',
      price: 'PKR 450',
      description: 'Aromatic rice with tender mutton pieces and special spices',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500',
      spice: 2,
    },
    {
      name: 'Seekh Kabab',
      price: 'PKR 300',
      description: 'Grilled minced meat skewers with traditional herbs',
      image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500',
      spice: 2,
    },
    {
      name: 'Chicken Tikka',
      price: 'PKR 800',
      description: 'Marinated chicken pieces grilled to perfection',
      image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500',
      spice: 2,
    },
  ];

  const whyChooseUs = [
    {
      icon: <ChefHat className="w-12 h-12" />,
      title: 'Expert Chefs',
      description: 'Traditional recipes passed down through generations',
    },
    {
      icon: <Clock className="w-12 h-12" />,
      title: 'Late Night Service',
      description: 'Open daily from 11 AM to 1 AM for your convenience',
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: 'Family Friendly',
      description: 'Comfortable atmosphere perfect for families',
    },
    {
      icon: <Shield className="w-12 h-12" />,
      title: 'Quality Guaranteed',
      description: 'Fresh ingredients and strict hygiene standards',
    },
    {
      icon: <Flame className="w-12 h-12" />,
      title: 'Authentic Taste',
      description: 'Village-style Pakistani cuisine that feels like home',
    },
    {
      icon: <UtensilsCrossed className="w-12 h-12" />,
      title: 'Diverse Menu',
      description: 'Wide variety of traditional Pakistani dishes',
    },
  ];

  const testimonials = [
    {
      name: 'Ahmed Khan',
      rating: 5,
      text: 'Best Pakistani food in the area! The karahi is absolutely amazing.',
      location: 'Lahore',
    },
    {
      name: 'Sara Malik',
      rating: 5,
      text: 'Love the authentic taste and family-friendly environment. Highly recommended!',
      location: 'Islamabad',
    },
    {
      name: 'Ali Hassan',
      rating: 5,
      text: 'Great food, great service, and open late. Perfect for late night cravings!',
      location: 'Rawalpindi',
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[600px] md:h-[700px] bg-gradient-to-r from-amber-900/90 to-stone-900/90 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1585937421612-70e008356f33?w=1600)',
            backgroundBlendMode: 'overlay',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
        
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <motion.div
            className="max-w-3xl text-white"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
              Experience Authentic<br />
              <span className="text-amber-400">Village-Style</span><br />
              Pakistani Cuisine
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200">
              Traditional recipes, fresh ingredients, unforgettable taste
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/menu"
                className="bg-gradient-to-r from-amber-600 to-amber-700 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-amber-700 hover:to-amber-800 transition-all shadow-xl hover:shadow-2xl hover:scale-105 transform text-center"
              >
                View Our Menu
              </Link>
              <a
                href="https://wa.me/923084761633?text=Hi%20PIND%20Restaurant%2C%20I%27d%20like%20to%20make%20a%20reservation"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-all shadow-xl hover:shadow-2xl hover:scale-105 transform text-center flex items-center justify-center gap-2 animate-pulse-slow"
              >
                <MessageCircle className="w-6 h-6" />
                Book via WhatsApp
              </a>
            </div>
            
            {/* Quick Info */}
            <div className="mt-12 flex flex-wrap gap-6">
              <div className="flex items-center gap-2">
                <Star className="w-6 h-6 text-yellow-400 fill-yellow-400" />
                <span className="text-lg font-semibold">4.8 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-6 h-6 text-amber-400" />
                <span className="text-lg">11 AM - 1 AM Daily</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-6 h-6 text-amber-400" />
                <a href="tel:+923084761633" className="text-lg hover:text-amber-400 transition-colors">
                  +92 308 4761633
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Dishes */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-stone-900">
              Featured <span className="text-amber-600">Dishes</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Explore our signature dishes made with authentic recipes and the finest ingredients
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDishes.map((dish, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-amber-600 text-white px-3 py-1 rounded-full text-sm font-bold">
                    {dish.price}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-bold mb-2 text-stone-900">{dish.name}</h3>
                  <p className="text-gray-600 text-sm mb-3">{dish.description}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-1">
                      {[...Array(dish.spice)].map((_, i) => (
                        <span key={i} className="text-red-500">🌶️</span>
                      ))}
                    </div>
                    <Link
                      to="/menu"
                      className="text-amber-600 hover:text-amber-700 font-semibold text-sm"
                    >
                      View Details →
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/menu"
              className="inline-block bg-gradient-to-r from-amber-600 to-amber-700 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:from-amber-700 hover:to-amber-800 transition-all shadow-lg hover:shadow-xl"
            >
              Explore Full Menu
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose PIND */}
      <section className="py-16 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-stone-900">
              Why Choose <span className="text-amber-600">PIND?</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Discover what makes us the best choice for authentic Pakistani cuisine
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {whyChooseUs.map((item, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2 text-center group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="text-amber-600 mb-4 inline-block group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-stone-900">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/about"
              className="inline-block bg-stone-900 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-stone-800 transition-all shadow-lg hover:shadow-xl"
            >
              Learn More About Us
            </Link>
          </div>
        </div>
      </section>

      {/* Opening Hours Widget */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-gradient-to-br from-amber-600 to-amber-800 rounded-2xl p-8 md:p-12 text-white shadow-2xl">
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-4">We're Open!</h3>
                <div className="flex items-center gap-3 mb-6">
                  <Clock className="w-8 h-8" />
                  <div>
                    <p className="text-2xl font-bold">11:00 AM - 1:00 AM</p>
                    <p className="text-amber-100">Open Every Day</p>
                  </div>
                </div>
                <p className="text-amber-50 mb-6">
                  Visit us for lunch, dinner, or late-night cravings. We're here to serve you authentic Pakistani cuisine whenever you need it!
                </p>
              </div>
              <div className="space-y-4">
                <a
                  href="tel:+923084761633"
                  className="block bg-white text-amber-700 px-6 py-4 rounded-lg font-semibold hover:bg-amber-50 transition-all text-center shadow-lg"
                >
                  <Phone className="inline-block w-5 h-5 mr-2" />
                  Call to Order: +92 308 4761633
                </a>
                <Link
                  to="/contact"
                  className="block bg-stone-900 text-white px-6 py-4 rounded-lg font-semibold hover:bg-stone-800 transition-all text-center shadow-lg"
                >
                  Book a Table
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gradient-to-br from-stone-900 to-amber-900 text-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              What Our <span className="text-amber-400">Customers Say</span>
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Don't just take our word for it - hear from our satisfied customers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-200 mb-4 italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-bold">{testimonial.name}</p>
                  <p className="text-sm text-amber-300">{testimonial.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Preview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-stone-900">
              Visit <span className="text-amber-600">Our Location</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-4">
              Kala Shah Kaku GT Road, Maridkey, Kala Shah Kaku, Punjab 54000
            </p>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3397.8!2d74.134!3d31.634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDM4JzAyLjQiTiA3NMKwMDgnMDIuNCJF!5e0!3m2!1sen!2s!4v1234567890"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="PIND Restaurant Location"
              />
            </div>
            <div className="text-center mt-8">
              <Link
                to="/map"
                className="inline-block bg-amber-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-amber-700 transition-all shadow-lg hover:shadow-xl"
              >
                <MapPin className="inline-block w-5 h-5 mr-2" />
                View Full Map & Directions
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-gradient-to-r from-amber-600 to-amber-800">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center text-white">
            <h3 className="text-3xl md:text-4xl font-bold mb-4">
              Stay Updated with Special Offers!
            </h3>
            <p className="text-amber-100 mb-8 text-lg">
              Subscribe to our newsletter and never miss out on exclusive deals and new menu items
            </p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-lg text-gray-900 focus:outline-none focus:ring-4 focus:ring-amber-300"
                required
              />
              <button
                type="submit"
                className="bg-stone-900 text-white px-8 py-4 rounded-lg font-semibold hover:bg-stone-800 transition-all shadow-lg whitespace-nowrap"
              >
                Subscribe Now
              </button>
            </form>
          </div>
        </div>
      </section>

    </div>
  );
}
