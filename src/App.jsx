import  { useState } from 'react';
import ProductCard from './Components/ProductCard';
import Cart from './Components/Cart';
const CARS_DATA = [
  {
    id: 1,
    name: 'Spicy Sports Car',
    price: 25000,
    rating: 4.8,
    deliveryTime: '20-30 min',
    description: 'Fast engine, premium leather seats, and sleek aerodynamic body.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=500',
    popular: true
  },
  {
    id: 2,
    name: 'Margherita Luxury SUV',
    price: 45000,
    rating: 4.7,
    deliveryTime: '25-35 min',
    description: 'Classic family SUV with modern safety features and luxury interior.',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=500',
    popular: false
  },
  {
    id: 3,
    name: 'Eco Green Electric',
    price: 32000,
    rating: 4.9,
    deliveryTime: '15-25 min',
    description: '100% Electric, eco-friendly, and perfect for city driving.',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=500',
    popular: true
  }
];

function App() {
  const [cartItems, setCartItems] = useState([]);
  const addToCart = (car) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === car.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === car.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prevItems, { ...car, quantity: 1 }];
    });
  };
  const incrementQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };
  const decrementQuantity = (id) => {
    setCartItems((prevItems) =>
      prevItems
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };
  const removeFromCart = (id) => {
    setCartItems((prevItems) => prevItems.filter((item) => item.id !== id));
  };
  return (
    <div className="min-h-screen bg-gray-50 p-6 font-sans">
      <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {CARS_DATA.map((car) => (
            <ProductCard key={car.id} car={car} onAdd={addToCart} />
          ))}
        </div>
        <div className="w-full lg:w-[400px] shrink-0">
          <Cart
            cartItems={cartItems}
            onIncrement={incrementQuantity}
            onDecrement={decrementQuantity}
            onRemove={removeFromCart}
          />
        </div>

      </div>
    </div>
  );
}

export default App;