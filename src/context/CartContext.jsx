/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react'
import { getProduct } from '../data/products'

const CartContext = createContext(null)
const STORAGE_KEY = 'eloria-cart'

function loadCart() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []
  } catch {
    return []
  }
}

function cartReducer(items, action) {
  switch (action.type) {
    case 'add': {
      const key = `${action.id}-${action.size}`
      const found = items.find((i) => i.key === key)
      if (found) {
        return items.map((i) => (i.key === key ? { ...i, qty: i.qty + action.qty } : i))
      }
      return [...items, { key, id: action.id, size: action.size, qty: action.qty }]
    }
    case 'update':
      return items.map((i) => (i.key === action.key ? { ...i, qty: Math.max(1, action.qty) } : i))
    case 'remove':
      return items.filter((i) => i.key !== action.key)
    case 'clear':
      return []
    default:
      return items
  }
}

export function CartProvider({ children }) {
  const [items, dispatch] = useReducer(cartReducer, [], loadCart)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const value = useMemo(() => {
    const detailed = items
      .map((i) => ({ ...i, product: getProduct(i.id) }))
      .filter((i) => i.product)

    return {
      items: detailed,
      count: detailed.reduce((sum, i) => sum + i.qty, 0),
      subtotal: detailed.reduce((sum, i) => sum + i.qty * i.product.price, 0),
      isOpen,
      openCart: () => setIsOpen(true),
      closeCart: () => setIsOpen(false),
      addToCart: (id, size, qty = 1) => {
        dispatch({ type: 'add', id, size, qty })
        setIsOpen(true)
      },
      updateQty: (key, qty) => dispatch({ type: 'update', key, qty }),
      removeItem: (key) => dispatch({ type: 'remove', key }),
      clearCart: () => dispatch({ type: 'clear' }),
    }
  }, [items, isOpen])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => useContext(CartContext)
