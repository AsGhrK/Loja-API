import Link from "next/link";
import Image from "next/image";

export default async function Product({params}){

    const resposta = await fetch("https://fakestoreapi.com/products/" + params.id)
    const data = await resposta.json();

    return(
        <main>
      
          <div key={data.id}>
            <h1>{data.title.slice(0, 16) + "..."}</h1>
            <Image width={300} height={300} src={data.image} />
            <h3>R$: {data.price}</h3>
            <p>{data.description.slice(0, 100) + "..."}</p>
            <p>{data.category}</p>
          </div>

          <a href="/">Voltar para a loja</a>
      </main>

    )
}