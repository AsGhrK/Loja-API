import Link from "next/link";
import Image from "next/image"; // Corrigido de Imaga para Image

export default function NotFound() {
    return (
        <main className="error-page">
            <div className="error-container">
                <Image 
                    src="/NotFund.webp" 
                    alt="Página não encontrada" 
                    width={400} 
                    height={300} 
                    priority
                />
                <h2>404 - Página Não Encontrada</h2>
                <p>Ops! O conteúdo que você procura sumiu no espaço.</p>
                <Link href="/" className="back-button">
                    Voltar para o Início
                </Link>
            </div>
        </main>
    )
}