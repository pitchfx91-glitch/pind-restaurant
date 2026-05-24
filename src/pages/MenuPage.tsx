import { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Flame, MessageCircle, Filter } from 'lucide-react';

interface MenuItem {
  name: string;
  description: string;
  price: string;
  image: string;
  spice: number;
  category: string;
}

export default function MenuPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: 'All Items' },
    { id: 'karahi', name: 'Karahi Dishes' },
    { id: 'biryani', name: 'Biryani & Rice' },
    { id: 'tikka', name: 'Tikka & Grilled' },
    { id: 'bbq', name: 'BBQ Special' },
    { id: 'desi', name: 'Desi Chicken' },
    { id: 'bread', name: 'Bread & Naan' },
    { id: 'beverages', name: 'Beverages' },
    { id: 'desserts', name: 'Desserts' },
  ];

  const menuItems: MenuItem[] = [
    // Karahi Dishes
    {
      name: 'Chicken Karahi',
      description: 'Traditional spicy chicken karahi cooked in authentic village style with tomatoes and green chilies',
      price: 'PKR 1,200',
      image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500',
      spice: 3,
      category: 'karahi',
    },
    {
      name: 'Mutton Karahi',
      description: 'Tender mutton pieces cooked in traditional karahi with aromatic spices',
      price: 'PKR 1,800',
      image: 'https://images.unsplash.com/photo-1585937421612-70e008356f33?w=500',
      spice: 3,
      category: 'karahi',
    },
    {
      name: 'White Karahi',
      description: 'Creamy white karahi with yogurt base and special herbs',
      price: 'PKR 1,400',
      image: 'https://images.unsplash.com/photo-1585937421612-70e008356f33?w=500',
      spice: 1,
      category: 'karahi',
    },
    // Biryani & Rice
    {
      name: 'Mutton Biryani',
      description: 'Aromatic basmati rice layered with tender mutton and special biryani spices',
      price: 'PKR 450',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500',
      spice: 2,
      category: 'biryani',
    },
    {
      name: 'Chicken Biryani',
      description: 'Fragrant rice with succulent chicken pieces and aromatic spices',
      price: 'PKR 350',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500',
      spice: 2,
      category: 'biryani',
    },
    {
      name: 'Prawn Biryani',
      description: 'Special biryani with fresh prawns and exotic flavors',
      price: 'PKR 550',
      image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=500',
      spice: 2,
      category: 'biryani',
    },
    // Tikka & Grilled
    {
      name: 'Chicken Tikka',
      description: 'Marinated chicken pieces grilled to perfection with traditional spices',
      price: 'PKR 800',
      image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500',
      spice: 2,
      category: 'tikka',
    },
    {
      name: 'Malai Boti',
      description: 'Creamy marinated chicken chunks grilled with mild spices',
      price: 'PKR 900',
      image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500',
      spice: 1,
      category: 'tikka',
    },
    {
      name: 'Beef Tikka',
      description: 'Tender beef pieces marinated and grilled to perfection',
      price: 'PKR 1,000',
      image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500',
      spice: 2,
      category: 'tikka',
    },
    // BBQ Special
    {
      name: 'Seekh Kabab',
      description: 'Grilled minced meat skewers with traditional herbs and spices',
      price: 'PKR 300',
      image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500',
      spice: 2,
      category: 'bbq',
    },
    {
      name: 'Chapli Kabab',
      description: 'Traditional flat meat patties with authentic Peshawari flavors',
      price: 'PKR 350',
      image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500',
      spice: 3,
      category: 'bbq',
    },
    {
      name: 'Reshmi Kabab',
      description: 'Soft and tender minced chicken kababs with special spices',
      price: 'PKR 400',
      image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500',
      spice: 1,
      category: 'bbq',
    },
    // Desi Chicken
    {
      name: 'Desi Murgh',
      description: 'Traditional free-range chicken curry with authentic village taste',
      price: 'PKR 1,500',
      image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500',
      spice: 3,
      category: 'desi',
    },
    {
      name: 'Desi Korma',
      description: 'Rich and creamy desi chicken in aromatic korma gravy',
      price: 'PKR 1,600',
      image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500',
      spice: 2,
      category: 'desi',
    },
    // Bread & Naan
    {
      name: 'Garlic Naan',
      description: 'Fresh naan topped with garlic and butter',
      price: 'PKR 80',
      image: 'https://images.unsplash.com/photo-1619985632461-f33748ef8291?w=500',
      spice: 0,
      category: 'bread',
    },
    {
      name: 'Butter Naan',
      description: 'Soft and fluffy naan brushed with butter',
      price: 'PKR 60',
      image: 'https://images.unsplash.com/photo-1619985632461-f33748ef8291?w=500',
      spice: 0,
      category: 'bread',
    },
    {
      name: 'Tandoori Roti',
      description: 'Whole wheat flatbread cooked in tandoor',
      price: 'PKR 40',
      image: 'https://images.unsplash.com/photo-1619985632461-f33748ef8291?w=500',
      spice: 0,
      category: 'bread',
    },
    {
      name: 'Paratha',
      description: 'Layered flatbread brushed with ghee',
      price: 'PKR 70',
      image: 'https://images.unsplash.com/photo-1619985632461-f33748ef8291?w=500',
      spice: 0,
      category: 'bread',
    },
    // Beverages
    {
      name: 'Fresh Lime Soda',
      description: 'Refreshing lime drink with soda',
      price: 'PKR 120',
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500',
      spice: 0,
      category: 'beverages',
    },
    {
      name: 'Lassi',
      description: 'Traditional yogurt-based drink - sweet or salty',
      price: 'PKR 150',
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500',
      spice: 0,
      category: 'beverages',
    },
    {
      name: 'Fresh Juices',
      description: 'Seasonal fresh fruit juices',
      price: 'PKR 180',
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500',
      spice: 0,
      category: 'beverages',
    },
    {
      name: 'Soft Drinks',
      description: 'Assorted soft drinks and colas',
      price: 'PKR 80',
      image: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500',
      spice: 0,
      category: 'beverages',
    },
    // Desserts
    {
      name: 'Gulab Jamun',
      description: 'Sweet milk dumplings in sugar syrup',
      price: 'PKR 200',
      image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=500',
      spice: 0,
      category: 'desserts',
    },
    {
      name: 'Kheer',
      description: 'Traditional rice pudding with nuts',
      price: 'PKR 180',
      image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=500',
      spice: 0,
      category: 'desserts',
    },
    {
      name: 'Kulfi',
      description: 'Traditional Pakistani ice cream',
      price: 'PKR 150',
      image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=500',
      spice: 0,
      category: 'desserts',
    },
  ];

  const filteredItems = menuItems.filter((item) => {
    const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative h-[400px] bg-gradient-to-r from-amber-900/90 to-stone-900/90 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1600)',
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
              Our <span className="text-amber-400">Menu</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 max-w-2xl mx-auto">
              Discover authentic Pakistani cuisine crafted with traditional recipes and fresh ingredients
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="bg-white py-8 sticky top-20 z-30 shadow-md">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-full md:w-96">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search dishes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent"
              />
            </div>

            {/* Filter Info */}
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Filter className="w-4 h-4" />
              <span>{filteredItems.length} dishes found</span>
            </div>
          </div>
        </div>
      </section>

      {/* Category Tabs */}
      <section className="bg-gradient-to-br from-amber-50 to-orange-50 py-8">
        <div className="container mx-auto px-4">
          <div className="flex overflow-x-auto gap-3 pb-4 hide-scrollbar">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-6 py-3 rounded-lg font-semibold whitespace-nowrap transition-all ${
                  activeCategory === category.id
                    ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-lg'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Menu Items Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          {filteredItems.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-2xl text-gray-500">No dishes found matching your search</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredItems.map((item, index) => (
                <motion.div
                  key={index}
                  className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 group hover:-translate-y-2"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                >
                  <div className="relative h-56 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    <div className="absolute top-4 right-4 bg-amber-600 text-white px-4 py-2 rounded-full font-bold shadow-lg">
                      {item.price}
                    </div>
                    {item.spice > 0 && (
                      <div className="absolute top-4 left-4 bg-red-600/90 text-white px-3 py-1 rounded-full flex items-center gap-1">
                        <Flame className="w-4 h-4" />
                        <span className="text-sm font-semibold">
                          {item.spice === 1 ? 'Mild' : item.spice === 2 ? 'Medium' : 'Spicy'}
                        </span>
                      </div>
                    )}
                  </div>
                  <div className="p-5">
                    <h3 className="text-xl font-bold mb-2 text-stone-900">{item.name}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <div className="flex gap-1">
                        {[...Array(item.spice)].map((_, i) => (
                          <span key={i} className="text-red-500">🌶️</span>
                        ))}
                        {item.spice === 0 && <span className="text-gray-400 text-sm">No spice</span>}
                      </div>
                      <a
                        href={`https://wa.me/923084761633?text=Hi%20PIND%2C%20I%27d%20like%20to%20order%20${encodeURIComponent(item.name)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-amber-600 hover:text-amber-700 font-semibold text-sm flex items-center gap-1"
                      >
                        Order Now →
                      </a>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Order CTA */}
      <section className="py-16 bg-gradient-to-r from-amber-600 to-amber-800">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Order?
          </h2>
          <p className="text-amber-100 text-lg mb-8 max-w-2xl mx-auto">
            Contact us now to place your order or book a table for an unforgettable dining experience
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="https://wa.me/923084761633?text=Hi%20PIND%20Restaurant%2C%20I%27d%20like%20to%20place%20an%20order"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-green-600 text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-green-700 transition-all shadow-xl hover:shadow-2xl"
            >
              <MessageCircle className="w-6 h-6" />
              Order via WhatsApp
            </a>
            <a
              href="tel:+923084761633"
              className="inline-flex items-center justify-center gap-2 bg-white text-amber-700 px-8 py-4 rounded-lg text-lg font-semibold hover:bg-amber-50 transition-all shadow-xl hover:shadow-2xl"
            >
              📞 Call to Order
            </a>
          </div>
        </div>
      </section>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .hide-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  );
}
