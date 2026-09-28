import React, { createContext, useContext, useState, useEffect } from 'react';
import { products as initialProducts } from '../data/products';

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [products] = useState(initialProducts);
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('aura_oak_cart');
      return saved ? JSON.parse(saved) : [
        { product: initialProducts[0], selectedColor: initialProducts[0].colors[0], quantity: 1 }
      ];
    } catch {
      return [{ product: initialProducts[0], selectedColor: initialProducts[0].colors[0], quantity: 1 }];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem('aura_oak_wishlist');
      return saved ? JSON.parse(saved) : [initialProducts[0].id, initialProducts[1].id];
    } catch {
      return [initialProducts[0].id, initialProducts[1].id];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem('aura_oak_cart', JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem('aura_oak_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error(e);
    }
  }, [wishlist]);

  const addNotification = (message, type = 'success') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      removeNotification(id);
    }, 4000);
  };

  const removeNotification = (id) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const addToCart = (product, color = null, quantity = 1) => {
    const selectedColor = color || (product.colors && product.colors[0]) || { name: 'Default', hex: '#121212' };
    setCart(prev => {
      const existingIndex = prev.findIndex(
        item => item.product.id === product.id && item.selectedColor.name === selectedColor.name
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prev, { product, selectedColor, quantity }];
      }
    });
    addNotification(`"${product.name}" added to your bag`, 'success');
  };

  const removeFromCart = (productId, colorName) => {
    setCart(prev => prev.filter(item => !(item.product.id === productId && item.selectedColor.name === colorName)));
    addNotification('Item removed from your bag', 'info');
  };

  const updateQuantity = (productId, colorName, delta) => {
    setCart(prev => prev.map(item => {
      if (item.product.id === productId && item.selectedColor.name === colorName) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : item;
      }
      return item;
    }));
  };

  const clearCart = () => {
    setCart([]);
  };

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.includes(product.id);
      if (exists) {
        addNotification(`Removed "${product.name}" from wishlist`, 'info');
        return prev.filter(id => id !== product.id);
      } else {
        addNotification(`Added "${product.name}" to wishlist`, 'success');
        return [...prev, product.id];
      }
    });
  };

  const isInWishlist = (productId) => wishlist.includes(productId);

  const cartTotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <ShopContext.Provider value={{
      products,
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      cartTotal,
      cartCount,
      isCartOpen,
      setIsCartOpen,
      wishlist,
      toggleWishlist,
      isInWishlist,
      quickViewProduct,
      setQuickViewProduct,
      searchQuery,
      setSearchQuery,
      isSearchOpen,
      setIsSearchOpen,
      notifications,
      addNotification,
      removeNotification
    }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => {
  const context = useContext(ShopContext);
  if (!context) {
    throw new Error('useShop must be used within a ShopProvider');
  }
  return context;
};
