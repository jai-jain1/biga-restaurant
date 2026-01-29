'use client';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';

export default function MenuSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeCategory, setActiveCategory] = useState('pizza');

  const categories = [
    { id: 'antipasti', name: 'Antipasti' },
    { id: 'pizza', name: 'Pizza' },
    { id: 'pasta', name: 'Pasta' },
    { id: 'drinks', name: 'Drinks' },
  ];

  const menuItems = {
    antipasti: [
      { name: 'Classic Salted Fries', desc: 'Crispy fries with salt & aioli', price: '₹199' },
      { name: 'Parsley Salt Fries', desc: 'Parsley salt & aioli', price: '₹249' },
      { name: 'Lemon Chilli Fries', desc: 'Lemon chilli salt & aioli', price: '₹249' },
      { name: 'Zucchini Fritte Alla Romana', desc: 'Thin crispy zucchini chips, cracked pepper, flavoured aioli', price: '₹279' },
      { name: 'Burrata Con Pomodorini Arrostiti', desc: 'Fresh burrata, chunky tomato jam, balsamic, spicy tomato sauce', price: '₹339' },
      { name: 'Pane All\'Aglio', desc: 'Classic garlic bread with EVOO, rosemary, crushed black pepper', price: '₹259' },
    ],
    pizza: [
      { name: 'Classic Margherita', desc: 'Pomodoro sauce, fior di latte, basil, EVOO', price: '₹389' },
      { name: 'Marinara', desc: 'Pomodoro sauce, garlic, chilli, fior di latte, basil, EVOO', price: '₹429' },
      { name: 'Picante Bianco', desc: 'Bianco sauce, jalapeño, fresh onion, caramelized onion, spring onion', price: '₹499' },
      { name: 'Tartufo E Funghi', desc: 'Bianco sauce, button mushroom, caramelized onion, truffle oil', price: '₹599' },
      { name: 'Burrata Al Pesto', desc: 'Burrata, basil pesto, zucchini, sundried tomato, cashew nuts', price: '₹489' },
      { name: 'Fiamma D\'Oro', desc: 'Romesco, fresh jalapeño, onion, red bell pepper, red chillies', price: '₹429' },
    ],
    pasta: [
      { name: 'Tagliatelle Al Tartufo', desc: 'Black truffle cream, parmesan cheese fondue, mushrooms', price: '₹599' },
      { name: 'Aglio E Olio', desc: 'Garlic, pepper, butter, parsley, EVOO, pangrattato', price: '₹389' },
      { name: 'Spaghetti Hot Honey Arrabbiata', desc: 'Spicy arrabbiata sauce, basil, chillies, hot honey', price: '₹399' },
      { name: 'Spinach Ricotta Tortellini', desc: 'Spinach & ricotta stuffing, tomato fondue, basil cream', price: '₹269' },
      { name: 'Rigatoni Pesto Cream', desc: 'Basil pesto, cream, parmesan, sundried tomato, cashew nut', price: '₹389' },
      { name: 'Rigatoni Alla Vodka', desc: 'Tomato fondue, cream, basil leaves, parmesan, chilli oil', price: '₹389' },
    ],
    drinks: [
      { name: 'Aachari Aam', desc: 'Tangy mango mocktail with Indian spices', price: '₹299' },
      { name: 'Spiced Orange Spritzer', desc: 'Fresh orange with aromatic spices', price: '₹299' },
      { name: 'Classic Cold Coffee', desc: 'Rich and creamy cold brew', price: '₹249' },
      { name: 'Hazelnut Cold Coffee', desc: 'Cold coffee with hazelnut syrup', price: '₹289' },
      { name: 'Salted Caramel Cold Coffee', desc: 'Cold coffee with salted caramel', price: '₹289' },
    ],
  };

  return (
    <section id="menu" className="py-32 bg-white">
      <div className="container mx-auto px-6 lg:px-16">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="font-sans text-sm uppercase tracking-widest text-accent font-semibold">
            Our Menu
          </span>
          <h2 className="font-display text-5xl lg:text-6xl font-bold text-olive-dark mt-4 mb-6">
            Italian Artistry
          </h2>
          <div className="divider-line"></div>
          <p className="font-sans text-lg text-olive max-w-2xl mx-auto mt-6">
            Each dish crafted with passion, using traditional recipes and the finest ingredients
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-8 py-3 font-sans font-semibold uppercase tracking-widest text-sm transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-olive-dark text-beige-light'
                  : 'bg-beige text-olive-dark hover:bg-beige-dark'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </motion.div>

        {/* Menu Items */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {menuItems[activeCategory].map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 * index }}
              className="menu-card bg-beige-light p-8 border-l-4 border-accent"
            >
              <div className="flex justify-between items-start mb-4">
                <h3 className="font-display text-2xl font-bold text-olive-dark pr-4">
                  {item.name}
                </h3>
                <span className="font-display text-2xl font-bold text-accent whitespace-nowrap">
                  {item.price}
                </span>
              </div>
              <p className="font-sans text-olive/80 leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8 }}
          className="text-center mt-16"
        >
          <button className="btn-primary">
            Download Full Menu
          </button>
        </motion.div>
      </div>
    </section>
  );
}