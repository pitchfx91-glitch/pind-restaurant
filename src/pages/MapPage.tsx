import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Navigation, Car, Home, MessageCircle } from 'lucide-react';

export default function MapPage() {
  const landmarks = [
    { name: 'GT Road', distance: '0 km', icon: <Home className="w-5 h-5" /> },
    { name: 'Maridkey', distance: 'Near', icon: <MapPin className="w-5 h-5" /> },
    { name: 'Kala Shah Kaku', distance: 'In city', icon: <MapPin className="w-5 h-5" /> },
  ];

  const directions = [
    {
      from: 'Lahore',
      route: 'Take GT Road towards Gujranwala, restaurant is located in Kala Shah Kaku',
      distance: '35 km',
      time: '40 minutes',
    },
    {
      from: 'Gujranwala',
      route: 'Take GT Road towards Lahore, find us in Kala Shah Kaku',
      distance: '45 km',
      time: '50 minutes',
    },
    {
      from: 'Sheikhupura',
      route: 'Head towards Kala Shah Kaku via GT Road',
      distance: '25 km',
      time: '30 minutes',
    },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[400px] bg-gradient-to-r from-amber-900/90 to-stone-900/90 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=1600)',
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
              Our <span className="text-amber-400">Location</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto">
              Easy to find, easy to reach - Visit us today!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Map Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Map */}
            <div className="lg:col-span-2">
              <motion.div
                className="rounded-2xl overflow-hidden shadow-2xl h-[600px]"
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3397.8!2d74.134!3d31.634!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzHCsDM4JzAyLjQiTiA3NMKwMDgnMDIuNCJF!5e0!3m2!1sen!2s!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="PIND Restaurant Full Map"
                />
              </motion.div>

              {/* Quick Actions Below Map */}
              <motion.div
                className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <a
                  href="https://www.google.com/maps/dir/?api=1&destination=31.634,74.134"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 rounded-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  <Navigation className="w-5 h-5" />
                  Get Directions
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=PIND+Restaurant+Kala+Shah+Kaku"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-green-600 to-green-700 text-white px-6 py-4 rounded-lg font-semibold hover:from-green-700 hover:to-green-800 transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  <MapPin className="w-5 h-5" />
                  Open in Google Maps
                </a>
              </motion.div>
            </div>

            {/* Location Details Card */}
            <div className="space-y-6">
              <motion.div
                className="bg-gradient-to-br from-amber-600 to-amber-800 rounded-2xl p-8 text-white shadow-xl"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
              >
                <h2 className="text-2xl font-bold mb-6">PIND Restaurant</h2>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-6 h-6 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">Address</p>
                      <p className="text-amber-100 text-sm">
                        P7M8+H67, Kala Shah Kaku GT Road,<br />
                        Maridkey, Kala Shah Kaku,<br />
                        Punjab 54000, Pakistan
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-6 h-6 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">Phone</p>
                      <a
                        href="tel:+923084761633"
                        className="text-amber-100 hover:text-white transition-colors"
                      >
                        +92 308 4761633
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-6 h-6 flex-shrink-0 mt-1" />
                    <div>
                      <p className="font-semibold mb-1">Hours</p>
                      <p className="text-amber-100 text-sm">
                        Open Daily<br />
                        11:00 AM - 1:00 AM
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/20">
                  <a
                    href="https://wa.me/923084761633?text=Hi%20PIND%20Restaurant"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-semibold transition-all text-center shadow-lg"
                  >
                    <MessageCircle className="inline w-5 h-5 mr-2" />
                    Message on WhatsApp
                  </a>
                </div>
              </motion.div>

              {/* Nearby Landmarks */}
              <motion.div
                className="bg-white rounded-2xl p-6 shadow-xl border border-gray-200"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <h3 className="text-xl font-bold mb-4 text-stone-900">Nearby Landmarks</h3>
                <div className="space-y-3">
                  {landmarks.map((landmark, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
                    >
                      <div className="flex items-center gap-2">
                        <div className="text-amber-600">{landmark.icon}</div>
                        <span className="text-gray-700">{landmark.name}</span>
                      </div>
                      <span className="text-sm text-gray-500">{landmark.distance}</span>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Parking Info */}
              <motion.div
                className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-6 border border-amber-200"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <div className="flex items-center gap-3 mb-3">
                  <Car className="w-6 h-6 text-amber-600" />
                  <h3 className="text-lg font-bold text-stone-900">Parking Available</h3>
                </div>
                <p className="text-gray-600 text-sm">
                  Ample parking space available for cars and motorcycles right at the restaurant.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Route Planning */}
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
              How to <span className="text-amber-600">Reach Us</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Approximate travel times from major cities
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {directions.map((direction, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-amber-600 to-amber-800 rounded-full flex items-center justify-center">
                    <Navigation className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-stone-900">From {direction.from}</h3>
                    <p className="text-sm text-amber-600">{direction.distance} • {direction.time}</p>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-4">{direction.route}</p>
                <a
                  href={`https://www.google.com/maps/dir/${direction.from}/PIND+Restaurant+Kala+Shah+Kaku`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-600 hover:text-amber-700 font-semibold text-sm flex items-center gap-1"
                >
                  Get Directions →
                </a>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-gradient-to-r from-stone-900 to-amber-900 text-white">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Need Help Finding Us?
            </h2>
            <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
              Call us for directions or any questions about our location
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+923084761633"
                className="inline-flex items-center justify-center gap-2 bg-amber-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-amber-700 transition-all shadow-xl"
              >
                <Phone className="w-6 h-6" />
                Call Now
              </a>
              <a
                href="https://wa.me/923084761633?text=Hi%2C%20I%20need%20help%20finding%20PIND%20Restaurant"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-all shadow-xl"
              >
                <MessageCircle className="w-6 h-6" />
                WhatsApp Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Street View Info */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-gray-600">
              <MapPin className="inline w-5 h-5 text-amber-600 mr-1" />
              Located on the iconic <strong>GT Road</strong>, we're easily accessible from all major cities in Punjab.
              Look for our prominent signboard on the roadside!
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
