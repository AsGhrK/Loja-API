"use client"

import { createContext, useContext, useState, useEffect } from "react"

const ProductContext = createContext()

export function ProductProvider({ children }) {
  const [products, setProducts] = useState([])
  const [allProducts, setAllProducts] = useState([])
  const [textSearch, setTextSearch] = useState("")
  const [categoryFilter, setCategoryFilter] = useState("all")

  useEffect(() => {
    async function fetchProducts() {
      const response = await fetch("https://fakestoreapi.com/products")
      const data = await response.json()
      setAllProducts(data)
      setProducts(data)
    }
    fetchProducts()
  }, [])

  useEffect(() => {
    let filtered = allProducts
    
    if (categoryFilter !== "all") {
      filtered = filtered.filter(product => product.category === categoryFilter)
    }
    if (textSearch.trim() !== "") {
      filtered = filtered.filter(product =>
        product.title.toLowerCase().includes(textSearch.toLowerCase()) ||
        product.description.toLowerCase().includes(textSearch.toLowerCase())
      )
    }

    setProducts(filtered)
  }, [textSearch, categoryFilter, allProducts])

  return (
    <ProductContext.Provider value={{
      products,
      textSearch,
      setTextSearch,
      categoryFilter,
      setCategoryFilter
    }}>
      {children}
    </ProductContext.Provider>
  )
}

export function useProducts() {
  return useContext(ProductContext)
}