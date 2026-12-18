# ✦ Molekinha - E-commerce de Calçados Femininos

Landing page e vitrine interativa desenvolvida para a loja de calçados femininos **Molekinha**, construída com **HTML5**, **CSS3** e **JavaScript puro (Vanilla JS)**. O projeto reúne identidade visual em roxo escuro, lilás suave e rosé gold, vitrine filtrável, carrinho de compras lateral com cupom de desconto, Área do Cliente e layout responsivo.

[![Ver Demonstração ao Vivo](https://img.shields.io/badge/Demo%20Online-Molekinha%20Store-4B1378?style=for-the-badge&logo=githubpages&logoColor=E8B4B8)](https://lpss10.github.io/molekinha-store/)

🔗 **Acessar o site online:** [https://lpss10.github.io/molekinha-store/](https://lpss10.github.io/molekinha-store/)

---

## 📸 Prévia do Site

![Prévia da Loja Virtual Molekinha](assets/preview-portal.png)

---

## 🎨 Paleta de Cores

- **Roxo Escuro (`#2A0845`):** Cabeçalho, barra superior de avisos, botões principais e rodapé.
- **Roxo Médio (`#4B1378`):** Gradientes, destaques interativos e preços.
- **Lilás Claro e Fundo (`#D8B4E2` / `#F8F3FA`):** Fundos suaves, superfícies da Área do Cliente e contrastes delicados.
- **Rosé Gold (`#E8B4B8` / `#C98A90`):** Badges promocionais, bordas de destaque e ações de compra.

---

## ✨ Funcionalidades Front-end

- **Página Inicial (Hero):** Banner de apresentação da coleção com chamada para ação, destaque de conforto e acesso rápido à coleção e à Área do Cliente.
- **Vitrine Interativa e Filtros:** Filtro por categorias (*Todos*, *Sandálias*, *Tênis Casuais*, *Sapatilhas*, *Botas & Coturnos*) e seleção de numeração (`34` a `39`) em cada produto.
- **Carrinho / Sacola Lateral (Drawer):** Painel deslizante para adicionar e remover itens, visualizar quantidade no contador do topo, acompanhar subtotal e total e simular a finalização do pedido com notificações visuais (toast).
- **Sistema de Desconto com Cupom:** Suporte ao cupom **`MOLEKINHA15`** (15% de desconto), com opção de copiar o código no banner promocional e aplicá-lo diretamente no carrinho recalculando o total na hora.
- **Responsividade:** Layout adaptável a diferentes tamanhos de tela (desktop, tablet e celular) por meio de CSS Grid, Flexbox e media queries (`@media (max-width: 820px)`), ajustando colunas, navegação e tipografia.
- **Área do Cliente:** Alternância entre abas de login e cadastro, botão de acesso rápido com conta demonstração e painel com histórico de pedidos recentes e dados do clube fidelidade.

---

## 📁 Estrutura de Pastas

```text
molekinha-store/
├── index.html
├── README.md
├── .gitignore
├── css/
│   └── style.css
├── js/
│   └── script.js
└── assets/
    ├── preview-portal.png
    └── img/
        ├── logo.png
        ├── banner-hero.jpg
        └── produtos/
            ├── sandalia-lilas.jpg
            └── tenis-rose.jpg
```

---

## 🚀 Como Executar Localmente

1. Clone este repositório:
   ```bash
   git clone https://github.com/LPSS10/molekinha-store.git
   ```
2. Acesse a pasta do projeto:
   ```bash
   cd molekinha-store
   ```
3. Abra o arquivo `index.html` diretamente no navegador ou utilize a extensão **Live Server** no VS Code.
