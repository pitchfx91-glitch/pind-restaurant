import { motion } from 'framer-motion';
import { Award, Users, Clock, Shield, Heart, Sparkles, ChefHat, Target } from 'lucide-react';

export default function AboutPage() {
  const stats = [
    { icon: <Users className="w-8 h-8" />, value: '10,000+', label: 'Happy Customers' },
    { icon: <Award className="w-8 h-8" />, value: '4.8★', label: 'Google Rating' },
    { icon: <ChefHat className="w-8 h-8" />, value: '15+', label: 'Years Experience' },
    { icon: <Clock className="w-8 h-8" />, value: '14 Hrs', label: 'Daily Service' },
  ];

  const values = [
    {
      icon: <Shield className="w-12 h-12" />,
      title: 'Quality Ingredients',
      description: 'We source only the freshest, locally-sourced ingredients to ensure authentic taste and quality in every dish.',
    },
    {
      icon: <Heart className="w-12 h-12" />,
      title: 'Traditional Recipes',
      description: 'Our recipes have been passed down through generations, preserving the authentic taste of village-style Pakistani cuisine.',
    },
    {
      icon: <Users className="w-12 h-12" />,
      title: 'Family-Friendly',
      description: 'We provide a warm, welcoming atmosphere perfect for families, friends, and celebrations of all kinds.',
    },
    {
      icon: <Sparkles className="w-12 h-12" />,
      title: 'Hygiene Standards',
      description: 'We maintain the highest standards of cleanliness and food safety to ensure your health and satisfaction.',
    },
    {
      icon: <Clock className="w-12 h-12" />,
      title: 'Late Night Service',
      description: 'Open from 11 AM to 1 AM daily, we\'re here to satisfy your cravings any time of day or night.',
    },
    {
      icon: <Target className="w-12 h-12" />,
      title: 'Affordable Pricing',
      description: 'Exceptional quality doesn\'t have to break the bank. We offer authentic cuisine at prices everyone can enjoy.',
    },
  ];

  const team = [
    {
      name: 'Chef Muhammad Rashid',
      role: 'Head Chef',
      experience: '20+ years',
      description: 'Master of traditional Pakistani cuisine with expertise in Karahi and BBQ specialties.',
    },
    {
      name: 'Chef Ahmed Ali',
      role: 'Tandoor Specialist',
      experience: '15+ years',
      description: 'Expert in tandoori cooking and bread making, ensuring perfect naans and rotis every time.',
    },
    {
      name: 'Chef Bilal Khan',
      role: 'Biryani Master',
      experience: '12+ years',
      description: 'Specializes in aromatic biryanis and rice dishes with authentic flavors.',
    },
  ];

  const gallery = [
    { image: 'https://images.unsplash.com/photo-1585937421612-70e008356f33?w=600', alt: 'Restaurant Interior' },
    { image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600', alt: 'Chef Cooking' },
    { image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600', alt: 'Signature Dish' },
    { image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=600', alt: 'BBQ Preparation' },
    { image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600', alt: 'Happy Customers' },
    { image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600', alt: 'Dining Area' },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[500px] bg-gradient-to-r from-amber-900/90 to-stone-900/90 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600)',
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
              About <span className="text-amber-400">PIND Restaurant</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-3xl mx-auto">
              Bringing the authentic taste of village-style Pakistani cuisine to Kala Shah Kaku since 2008
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gradient-to-br from-amber-600 to-amber-800">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center text-white"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="inline-block mb-4 text-amber-200">
                  {stat.icon}
                </div>
                <h3 className="text-4xl md:text-5xl font-bold mb-2">{stat.value}</h3>
                <p className="text-amber-100 text-sm md:text-base">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="text-center mb-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-stone-900">
                Our <span className="text-amber-600">Story</span>
              </h2>
            </motion.div>

            <motion.div
              className="prose prose-lg max-w-none text-gray-700"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <p className="text-lg leading-relaxed mb-6">
                PIND Restaurant was born from a passion for authentic Pakistani cuisine and a desire to bring the rich flavors of traditional village cooking to the heart of Kala Shah Kaku. The word "PIND" means village in Punjabi, and this embodies our commitment to preserving the rustic, home-style cooking methods that have been cherished for generations.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                Since our establishment in 2008, we have been dedicated to serving the finest Pakistani dishes, from sizzling karahis to aromatic biryanis, all prepared using time-honored recipes and the freshest ingredients. Our chefs bring decades of experience, having learned their craft from master cooks in villages across Punjab.
              </p>
              <p className="text-lg leading-relaxed mb-6">
                What started as a small family restaurant has grown into a beloved dining destination, serving thousands of satisfied customers who return time and again for our authentic flavors, warm hospitality, and commitment to quality. We take pride in being open late into the night, ensuring that whenever hunger strikes, we're here to serve you with the same dedication and quality that has become our hallmark.
              </p>
              <p className="text-lg leading-relaxed">
                At PIND, we don't just serve food – we serve memories, traditions, and the genuine taste of Pakistani heritage in every dish that leaves our kitchen.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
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
              Discover what sets us apart and makes us the preferred choice for authentic Pakistani cuisine
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="text-amber-600 mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-stone-900">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team */}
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
              Meet Our <span className="text-amber-600">Expert Chefs</span>
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Our talented team brings decades of culinary expertise to every dish
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {team.map((member, index) => (
              <motion.div
                key={index}
                className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-8 text-center hover:shadow-xl transition-all duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="w-24 h-24 bg-gradient-to-br from-amber-600 to-amber-800 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <ChefHat className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-stone-900">{member.name}</h3>
                <p className="text-amber-600 font-semibold mb-2">{member.role}</p>
                <p className="text-sm text-gray-500 mb-3">{member.experience}</p>
                <p className="text-gray-600 text-sm">{member.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-16 bg-gradient-to-br from-stone-900 to-amber-900">
        <div className="container mx-auto px-4">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">
              Our <span className="text-amber-400">Gallery</span>
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              A glimpse into our restaurant, cuisine, and happy customers
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {gallery.map((item, index) => (
              <motion.div
                key={index}
                className="relative h-64 rounded-xl overflow-hidden group cursor-pointer shadow-xl"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <p className="text-white font-semibold p-4">{item.alt}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Awards & Recognition */}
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
              Awards & <span className="text-amber-600">Recognition</span>
            </h2>
          </motion.div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-2xl p-8 md:p-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="grid md:grid-cols-2 gap-8">
                <div className="text-center">
                  <Award className="w-16 h-16 text-amber-600 mx-auto mb-4" />
                  <h3 className="text-3xl font-bold mb-2 text-stone-900">4.8★ Rating</h3>
                  <p className="text-gray-600">on Google Reviews</p>
                  <p className="text-sm text-gray-500 mt-2">Based on 500+ reviews</p>
                </div>
                <div className="text-center">
                  <Heart className="w-16 h-16 text-amber-600 mx-auto mb-4" />
                  <h3 className="text-3xl font-bold mb-2 text-stone-900">10,000+</h3>
                  <p className="text-gray-600">Satisfied Customers</p>
                  <p className="text-sm text-gray-500 mt-2">And counting...</p>
                </div>
              </div>
              <div className="mt-8 text-center">
                <p className="text-gray-700 italic">
                  "Consistently recognized as one of the best Pakistani restaurants in the region, PIND has become a beloved dining destination for locals and travelers alike."
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
