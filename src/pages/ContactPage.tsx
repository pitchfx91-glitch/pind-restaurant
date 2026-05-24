import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MapPin, Clock, Mail, MessageCircle, Send, Calendar, Users } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const message = `Hi PIND Restaurant,\n\nI'd like to make a reservation:\n\nName: ${formData.name}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nDate: ${formData.date}\nTime: ${formData.time}\nNumber of Guests: ${formData.guests}\nSpecial Requests: ${formData.message}`;
    
    window.open(`https://wa.me/923084761633?text=${encodeURIComponent(message)}`, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const getCurrentTime = () => {
    const now = new Date();
    const hours = now.getHours();
    const isOpen = hours >= 11 || hours < 1;
    return isOpen;
  };

  const contactInfo = [
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Phone',
      value: '+92 308 4761633',
      link: 'tel:+923084761633',
      description: 'Call us for reservations',
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: 'WhatsApp',
      value: 'Message Us',
      link: 'https://wa.me/923084761633?text=Hi%20PIND%20Restaurant',
      description: 'Quick order via WhatsApp',
    },
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      value: 'info@pindrestaurant.com',
      link: 'mailto:info@pindrestaurant.com',
      description: 'Send us an email',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Address',
      value: 'Kala Shah Kaku GT Road',
      link: '/map',
      description: 'Maridkey, Punjab 54000',
    },
  ];

  const openingHours = [
    { day: 'Monday', hours: '11:00 AM - 1:00 AM' },
    { day: 'Tuesday', hours: '11:00 AM - 1:00 AM' },
    { day: 'Wednesday', hours: '11:00 AM - 1:00 AM' },
    { day: 'Thursday', hours: '11:00 AM - 1:00 AM' },
    { day: 'Friday', hours: '11:00 AM - 1:00 AM' },
    { day: 'Saturday', hours: '11:00 AM - 1:00 AM' },
    { day: 'Sunday', hours: '11:00 AM - 1:00 AM' },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[400px] bg-gradient-to-r from-amber-900/90 to-stone-900/90 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1552566626-52f8b828add9?w=1600)',
            backgroundBlendMode: 'overlay',
          }}
        />
        <div className="absolute inset-0 bg-black/60" />
        
        <div className="relative container mx-auto px-4 h-full flex flex-col justify-center items-center text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-4">
              Contact <span className="text-amber-400">Us</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto">
              Get in touch for reservations, orders, or any inquiries
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.link}
                target={info.link.startsWith('http') ? '_blank' : undefined}
                rel={info.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="text-amber-600 mb-4 group-hover:scale-110 transition-transform">
                  {info.icon}
                </div>
                <h3 className="text-lg font-bold mb-2 text-stone-900">{info.title}</h3>
                <p className="text-amber-600 font-semibold mb-1">{info.value}</p>
                <p className="text-sm text-gray-600">{info.description}</p>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="py-16 bg-gradient-to-br from-amber-50 to-orange-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Reservation Form */}
            <motion.div
              className="bg-white rounded-2xl p-8 shadow-xl"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-bold mb-6 text-stone-900">
                Book a <span className="text-amber-600">Table</span>
              </h2>
              <p className="text-gray-600 mb-8">
                Fill out the form below and we'll confirm your reservation via WhatsApp
              </p>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="+92 300 1234567"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      <Calendar className="inline w-4 h-4 mr-1" />
                      Date *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      <Clock className="inline w-4 h-4 mr-1" />
                      Time *
                    </label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                    >
                      <option value="">Select time</option>
                      <option value="11:00 AM">11:00 AM</option>
                      <option value="12:00 PM">12:00 PM</option>
                      <option value="1:00 PM">1:00 PM</option>
                      <option value="2:00 PM">2:00 PM</option>
                      <option value="6:00 PM">6:00 PM</option>
                      <option value="7:00 PM">7:00 PM</option>
                      <option value="8:00 PM">8:00 PM</option>
                      <option value="9:00 PM">9:00 PM</option>
                      <option value="10:00 PM">10:00 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Users className="inline w-4 h-4 mr-1" />
                    Number of Guests *
                  </label>
                  <select
                    name="guests"
                    value={formData.guests}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
                  >
                    <option value="">Select guests</option>
                    <option value="1">1 Person</option>
                    <option value="2">2 People</option>
                    <option value="3">3 People</option>
                    <option value="4">4 People</option>
                    <option value="5">5 People</option>
                    <option value="6+">6+ People</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Special Requests
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent resize-none"
                    placeholder="Any special requirements or dietary restrictions?"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-4 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-5 h-5" />
                  Confirm via WhatsApp
                </button>
              </form>
            </motion.div>

            {/* Opening Hours & Quick Order */}
            <div className="space-y-8">
              {/* Opening Hours */}
              <motion.div
                className="bg-white rounded-2xl p-8 shadow-xl"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-3xl font-bold text-stone-900">
                    Opening <span className="text-amber-600">Hours</span>
                  </h2>
                  <div className={`px-4 py-2 rounded-full font-semibold ${getCurrentTime() ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                    {getCurrentTime() ? "We're Open!" : "We're Closed"}
                  </div>
                </div>

                <div className="space-y-3">
                  {openingHours.map((schedule, index) => {
                    const today = new Date().toLocaleDateString('en-US', { weekday: 'long' });
                    const isToday = schedule.day === today;
                    
                    return (
                      <div
                        key={index}
                        className={`flex justify-between py-3 border-b border-gray-100 ${
                          isToday ? 'bg-amber-50 -mx-4 px-4 rounded-lg font-semibold' : ''
                        }`}
                      >
                        <span className={isToday ? 'text-amber-700' : 'text-gray-700'}>
                          {schedule.day}
                        </span>
                        <span className={isToday ? 'text-amber-600' : 'text-gray-600'}>
                          {schedule.hours}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-6 p-4 bg-amber-50 rounded-lg">
                  <p className="text-sm text-gray-700">
                    <Clock className="inline w-4 h-4 text-amber-600 mr-1" />
                    We serve you <strong>14 hours daily</strong> from lunch to late night!
                  </p>
                </div>
              </motion.div>

              {/* Quick Order */}
              <motion.div
                className="bg-gradient-to-br from-amber-600 to-amber-800 rounded-2xl p-8 shadow-xl text-white"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-2xl font-bold mb-4">Quick Order</h3>
                <p className="text-amber-100 mb-6">
                  Don't want to fill a form? Contact us directly for instant orders!
                </p>

                <div className="space-y-4">
                  <a
                    href="https://wa.me/923084761633?text=Hi%20PIND%20Restaurant%2C%20I%27d%20like%20to%20place%20an%20order"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-green-600 hover:bg-green-700 text-white px-6 py-4 rounded-lg font-semibold transition-all shadow-lg text-center"
                  >
                    <MessageCircle className="inline w-5 h-5 mr-2" />
                    Order via WhatsApp
                  </a>

                  <a
                    href="tel:+923084761633"
                    className="block bg-white text-amber-700 px-6 py-4 rounded-lg font-semibold hover:bg-amber-50 transition-all shadow-lg text-center"
                  >
                    <Phone className="inline w-5 h-5 mr-2" />
                    Call: +92 308 4761633
                  </a>

                  <a
                    href="mailto:info@pindrestaurant.com"
                    className="block bg-stone-900 hover:bg-stone-800 text-white px-6 py-4 rounded-lg font-semibold transition-all shadow-lg text-center"
                  >
                    <Send className="inline w-5 h-5 mr-2" />
                    Email Us
                  </a>
                </div>
              </motion.div>
            </div>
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
              Find <span className="text-amber-600">Us</span>
            </h2>
            <p className="text-gray-600 text-lg">
              P7M8+H67, Kala Shah Kaku GT Road, Maridkey, Punjab 54000
            </p>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3397.8!2d74.134!3d31.634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDM4JzAyLjQiTiA3NMKwMDgnMDIuNCJF!5e0!3m2!1sen!2s!4v1234567890"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="PIND Restaurant Location"
              />
            </div>
            <div className="text-center mt-8">
              <a
                href="/map"
                className="inline-block bg-amber-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-amber-700 transition-all shadow-lg hover:shadow-xl"
              >
                <MapPin className="inline-block w-5 h-5 mr-2" />
                View Full Map & Get Directions
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
