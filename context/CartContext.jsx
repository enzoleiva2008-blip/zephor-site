'use client'

import { createContext, useContext, useReducer, useState } from 'react'

const CartContext = createContext(null)

function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD': {
      const exists = state.items.find(
        i => i.id === action.item.id && i.size === action.item.size
      )
      if (exists) {
        return {
          ...state,
          items: state.items.map(i =>
            i.id === action.item.id && i.size === action.item.size
              ? { ...i, qty: i.qty + 1 }
              : i
          ),
        }
      }
      return { ...state, items: [...state.items, { ...action.item, qty: 1 }] }
    }
    case 'REMOVE':
      return { ...state, items: state.items.filter(i => !(i.id === action.id && i.size === action.size)) }
    case 'UPDATE_QTY':
      return {
        ...state,
        items: state.items.map(i =>
          i.id === action.id && i.size === action.size ? { ...i, qty: action.qty } : i
        ),
      }
    case 'CLEAR':
      return { ...state, items: [] }
    default:
      return state
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })
  const [isOpen, setIsOpen] = useState(false)

  const addItem = (item) => {
    dispatch({ type: 'ADD', item })
    setIsOpen(true)
  }
  const removeItem = (id, size) => dispatch({ type: 'REMOVE', id, size })
  const updateQty = (id, size, qty) => {
    if (qty < 1) return removeItem(id, size)
    dispatch({ type: 'UPDATE_QTY', id, size, qty })
  }
  const clear = () => dispatch({ type: 'CLEAR' })

  const total = state.items.reduce((acc, i) => acc + i.price * i.qty, 0)
  const count = state.items.reduce((acc, i) => acc + i.qty, 0)

  return (
    <CartContext.Provider value={{ items: state.items, total, count, isOpen, setIsOpen, addItem, removeItem, updateQty, clear }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}
