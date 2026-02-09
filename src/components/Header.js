"use client"

import { useProducts } from "../context/ProductContext"

export default function Header() {
  const { textSearch, setTextSearch, categoryFilter, setCategoryFilter } = useProducts()

  const categories = [
    "all",
    "electronics",
    "jewelery",
    "men's clothing",
    "women's clothing"
  ]

  return (
    <header>
      <h1>Loja API</h1>
      <div className="search-container">
        <input
          type="text"
          placeholder="Pesquisar produtos..."
          value={textSearch}
          onChange={(e) => setTextSearch(e.target.value)}
        />
        <select 
          value={categoryFilter} 
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="all">Todas as Categorias</option>
          <option value="electronics">Eletrônicos</option>
          <option value="jewelery">Joias</option>
          <option value="men's clothing">Roupas Masculinas</option>
          <option value="women's clothing">Roupas Femininas</option>
        </select>
      </div>
    </header>
  )
}