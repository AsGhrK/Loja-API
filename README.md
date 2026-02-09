# 🛍️ Loja API - E-commerce Application

## 📌 Sobre o Projeto

**Loja API** é uma aplicação de e-commerce construída com Next.js 14, projetada para oferecer uma experiência de compra online moderna e responsiva. O projeto utiliza a Fake Store API como fonte de dados para produtos, permitindo demonstrar capacidades de integração com APIs externas e renderização de conteúdo dinâmico.

### Objetivo
Criar uma plataforma de compras online que demonstre boas práticas de desenvolvimento web moderno, incluindo otimização de imagens, renderização server-side e integração com APIs REST.

### Problema que Resolve
- Demonstra implementação prática de um e-commerce usando tecnologias modernas
- Fornece uma base reutilizável para projetos de comércio eletrônico
- Exemplifica integração com APIs de terceiros para catálogo de produtos

### Público-alvo
- Desenvolvedores que desejam aprender Next.js 14
- Empresas buscando uma base para seu e-commerce
- Estudantes de desenvolvimento web full-stack

---

## 🗂️ Estrutura do Repositório

⚠️ **Nota:** A estrutura completa do projeto não foi fornecida. Abaixo está a estrutura mínima identificada e a estrutura esperada para um projeto Next.js:

```
shop/
├── 📄 package.json                 # Dependências e scripts do projeto
├── 📄 package-lock.json            # Lock file para dependências
├── 📄 next.config.mjs              # Configurações do Next.js
├── 📁 app/                         # (Esperado) App Router do Next.js 14
│   ├── layout.js                   # Layout principal
│   ├── page.js                     # Página inicial
│   └── ...                         # Outras rotas e páginas
├── 📁 components/                  # (Esperado) Componentes reutilizáveis
├── 📁 public/                      # (Esperado) Arquivos estáticos
│   └── NotFund.webp               # Imagem de "não encontrado"
```

### Descrição dos Arquivos Principais

- **`package.json`**: Define o projeto como "shop", versão 0.1.0, com scripts para desenvolvimento, build e produção
- **`next.config.mjs`**: Configura domínios permitidos para otimização de imagens Next.js
- **`package-lock.json`**: Garante instalação consistente das dependências em diferentes ambientes

---

## ⚙️ Stack Tecnológica

### Core
- **[Next.js 14.2.3](https://nextjs.org/)** - Framework React com renderização híbrida (SSR/SSG)
- **[React 18](https://react.dev/)** - Biblioteca JavaScript para interfaces de usuário
- **[React DOM 18](https://react.dev/)** - Renderização do React no navegador

### Características do Next.js Utilizadas
- **App Router** - Sistema de roteamento baseado em sistema de arquivos
- **Image Optimization** - Otimização automática de imagens
- **Server Components** - Componentes renderizados no servidor por padrão
- **SWC Compiler** - Compilador Rust ultra-rápido para transformação de código

### Integrações Externas
- **Fake Store API** (`fakestoreapi.com`) - API de produtos para e-commerce
- **Reddit Media** (`styles.redditmedia.com`) - Possível integração com conteúdo social

---

## 🧠 Funcionamento Interno

### Arquitetura
O projeto utiliza o **App Router** do Next.js 14, que oferece:
- Renderização Server-Side por padrão
- Streaming de componentes
- Layouts aninhados
- Loading states integrados

### Configurações de Imagem
O `next.config.mjs` está configurado para otimizar imagens de domínios específicos:

```javascript
images: {
  domains: [
    "fakestoreapi.com",           // Imagens de produtos da API
    "icon.svg",                    // Ícones SVG
    "NotFund.webp"                 // Imagem de fallback
  ]
}
```

Isso permite que o Next.js:
- Redimensione imagens automaticamente
- Converta para formatos modernos (WebP, AVIF)
- Implemente lazy loading nativo
- Otimize performance de carregamento

### Fluxo Esperado da Aplicação
1. **Requisição inicial** → Servidor Next.js renderiza a página
2. **Fetch de dados** → Busca produtos da Fake Store API
3. **Renderização** → Server Components geram HTML otimizado
4. **Hidratação** → Client Components tornam-se interativos no navegador
5. **Navegação** → Transições client-side via App Router

---

## 🚀 Como Rodar o Projeto Localmente

### Pré-requisitos
- **Node.js** ≥ 18.17.0 (recomendado: LTS)
- **npm** ou **yarn** ou **pnpm**
- Git (para clonar o repositório)

### Instalação

1. **Clone o repositório**
```bash
git clone <URL_DO_REPOSITORIO>
cd shop
```

2. **Instale as dependências**
```bash
npm install
# ou
yarn install
# ou
pnpm install
```

3. **Execute o servidor de desenvolvimento**
```bash
npm run dev
# ou
yarn dev
# ou
pnpm dev
```

4. **Acesse a aplicação**
```
http://localhost:3000
```

### Scripts Disponíveis

| Comando | Descrição |
|---------|-----------|
| `npm run dev` | Inicia servidor de desenvolvimento (modo watch) |
| `npm run build` | Cria build otimizado para produção |
| `npm run start` | Inicia servidor de produção (requer build prévio) |
| `npm run lint` | Executa verificação de lint no código |

---

## 📦 Configurações Importantes

### Next.js Config
O arquivo `next.config.mjs` contém configurações essenciais:

- **Otimização de Imagens**: Domínios permitidos para `next/image`
- **Configuração ESM**: Usa módulos ES (.mjs) por padrão

### Variáveis de Ambiente
⚠️ **Não identificadas no projeto atual**

Para adicionar variáveis de ambiente, crie:
- `.env.local` (desenvolvimento, não commitado)
- `.env.production` (produção)

Exemplo:
```env
NEXT_PUBLIC_API_URL=https://fakestoreapi.com
```

### TypeScript
⚠️ **Não configurado** - O projeto usa JavaScript puro. Para adicionar TypeScript:
```bash
npm install --save-dev typescript @types/react @types/node
```

---

## 🧪 Testes

⚠️ **Não implementados**

### Recomendações para Implementação

**Framework sugerido:**
```bash
npm install --save-dev @testing-library/react @testing-library/jest-dom jest jest-environment-jsdom
```

**Estrutura recomendada:**
```
shop/
├── __tests__/              # Testes integrados
├── components/
│   └── __tests__/          # Testes de componentes
└── jest.config.js          # Configuração do Jest
```

**Tipos de teste sugeridos:**
- ✅ Testes unitários para componentes
- ✅ Testes de integração para fluxos de compra
- ✅ Testes E2E com Playwright (já suportado pelo Next.js)

---

## 📈 Boas Práticas Adotadas

### ✅ Pontos Positivos

1. **Next.js 14** - Uso da versão mais recente com App Router
2. **Otimização de Imagens** - Configuração de domínios para `next/image`
3. **Lock File** - `package-lock.json` garante consistência de dependências
4. **Configuração Modular** - Uso de `.mjs` para Next.js config
5. **Integração com API Externa** - Configuração para Fake Store API


## 🤝 Contribuindo

Contribuições são bem-vindas! Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

### Padrões de Código
- Use ESLint para manter consistência
- Siga convenções de nomenclatura React
- Escreva commits semânticos (Conventional Commits)

---

## 📄 Licença

⚠️ **Não especificada** - Considere adicionar uma licença (MIT, Apache 2.0, GPL-3.0)

---

## 👥 Autor

⚠️ **Informações não fornecidas**

---

## 🔗 Links Úteis

- [Documentação Next.js](https://nextjs.org/docs)
- [Fake Store API](https://fakestoreapi.com/)
- [React Documentation](https://react.dev/)
- [Vercel Deployment](https://vercel.com/docs)

---

## ⚡ Status do Projeto

🚧 **Em Desenvolvimento** - Estrutura inicial configurada, aguardando implementação completa

---

**Última atualização:** Fevereiro 2026

**Versão Next.js:** 14.2.3

**Node.js requerido:** ≥18.17.0
