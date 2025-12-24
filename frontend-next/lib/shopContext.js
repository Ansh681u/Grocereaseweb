// lib/shopContext.js
import { createContext, useContext, useState, useEffect } from 'react'

const ShopContext = createContext()

export const ShopProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState({})
  const [allProducts, setAllProducts] = useState([])
  const [user, setUser] = useState(null)

  useEffect(() => {
    // Load cart from localStorage
    const savedCart = localStorage.getItem('cartItems')
    if (savedCart) {
      setCartItems(JSON.parse(savedCart))
    }
  }, [])

  const addToCart = (itemId) => {
    setCartItems((prev) => ({
      ...prev,
      [itemId]: (prev[itemId] || 0) + 1,
    }))
  }

  const removeFromCart = (itemId) => {
    setCartItems((prev) => {
      const updated = { ...prev }
      delete updated[itemId]
      return updated
    })
  }

  const getTotalCartAmount = () => {
    return Object.keys(cartItems).reduce((total, itemId) => {
      const product = allProducts.find((p) => p.id === parseInt(itemId))
      return total + (product ? product.new_price * cartItems[itemId] : 0)
    }, 0)
  }

  return (
    <ShopContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        getTotalCartAmount,
        allProducts,
        setAllProducts,
        user,
        setUser,
      }}
    >
      {children}
    </ShopContext.Provider>
  )
}

export const useShop = () => {
  const context = useContext(ShopContext)
  if (!context) {
    throw new Error('useShop must be used within ShopProvider')
  }
  return context
}
