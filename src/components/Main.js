"use client"

import Image from "next/image"
import Link from "next/link"
import { useProducts } from "../context/ProductContext"

export default function Main() {
  const { products } = useProducts()

  return (
    <main>
      {products.length === 0 ? (
        <p>Nenhum produto encontrado.</p>
      ) : (
        products.map((product) => (
          <div key={product.id}>
             <Link href={"/product/" + product.id}>
            <h1>{product.title.slice(0, 25) + "..."}</h1>
            <Image width={300} height={300} src={product.image} alt={product.title} />
            <h3>R$: {product.price}</h3>
            <p>{product.description.slice(0, 100) + "..."}</p>
            <p>{product.category}</p>
            </Link>
          </div>
        ))
      )}
    </main>
  )
}