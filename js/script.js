/* =========================================
   CATÁLOGO DE PRODUTOS MOLEKINHA
   Dica: Quando salvar suas imagens em assets/img/produtos/,
   troque o campo "imagem" pelo caminho local, ex:
   imagem: "assets/img/produtos/sandalia-lilas.jpg"
   ========================================= */
const produtos = [
  {
    id: 1,
    nome: "Sandália Salto Bloco Lavanda",
    categoria: "sandalias",
    preco: 159.90,
    tag: "Mais Vendida",
    imagem: "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 2,
    nome: "Tênis Casual Rosé Gold",
    categoria: "tenis",
    preco: 189.90,
    tag: "Conforto",
    imagem: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 3,
    nome: "Sapatilha Bico Fino Ametista",
    categoria: "sapatilhas",
    preco: 129.90,
    tag: "Clássica",
    imagem: "https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: 4,
    nome: "Bota Coturno Roxo Noite",
    categoria: "botas",
    preco: 239.90,
    tag: "Lançamento",
    imagem: "https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=600&q=80"
  }
];

let sacola = [];
let descontoAtivo = false;
const tamanhosSelecionados = {};

/* =========================================
   RENDERIZAÇÃO E FILTRO DA VITRINE
   ========================================= */
function renderizarProdutos(lista) {
  const grid = document.getElementById("products-grid");
  grid.innerHTML = "";

  lista.forEach((produto) => {
    if (!tamanhosSelecionados[produto.id]) {
      tamanhosSelecionados[produto.id] = 36;
    }

    const tamanhos = [34, 35, 36, 37, 38, 39];
    const botoesTamanho = tamanhos
      .map(
        (tam) => `
        <button 
          class="size-btn ${tamanhosSelecionados[produto.id] === tam ? "selected" : ""}" 
          onclick="selecionarTamanho(${produto.id}, ${tam})">
          ${tam}
        </button>`
      )
      .join("");

    grid.innerHTML += `
      <article class="product-card">
        <div class="product-img-wrap">
          <span class="product-tag">${produto.tag}</span>
          <img src="${produto.imagem}" alt="${produto.nome}">
        </div>
        <div class="product-info">
          <h3>${produto.nome}</h3>
          <div class="product-price">R$ ${produto.preco.toFixed(2).replace(".", ",")}</div>
          <div class="size-selector">${botoesTamanho}</div>
          <button class="btn-add-cart" onclick="adicionarSacola(${produto.id})">
            Adicionar à Sacola
          </button>
        </div>
      </article>
    `;
  });
}

function filtrarProdutos(categoria, botao) {
  document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.remove("active"));
  botao.classList.add("active");

  if (categoria === "todos") {
    renderizarProdutos(produtos);
  } else {
    const filtrados = produtos.filter((p) => p.categoria === categoria);
    renderizarProdutos(filtrados);
  }
}

function selecionarTamanho(produtoId, tamanho) {
  tamanhosSelecionados[produtoId] = tamanho;
  const filtroAtivo = document.querySelector(".filter-btn.active").innerText.toLowerCase();
  if (filtroAtivo.includes("todos")) {
    renderizarProdutos(produtos);
  } else {
    renderizarProdutos(produtos);
  }
}

/* =========================================
   SACOLA DE COMPRAS E CUPOM
   ========================================= */
function toggleCart() {
  document.getElementById("cart-drawer").classList.toggle("open");
  document.getElementById("cart-overlay").classList.toggle("open");
}

function adicionarSacola(produtoId) {
  const produto = produtos.find((p) => p.id === produtoId);
  const tamanho = tamanhosSelecionados[produtoId] || 36;

  sacola.push({
    uid: Date.now() + Math.random(),
    nome: produto.nome,
    preco: produto.preco,
    tamanho: tamanho
  });

  atualizarSacola();
  mostrarToast(`"${produto.nome}" (Tam. ${tamanho}) adicionado à sacola!`);
}

function removerSacola(uid) {
  sacola = sacola.filter((item) => item.uid !== uid);
  atualizarSacola();
}

function atualizarSacola() {
  const container = document.getElementById("cart-items");
  const badge = document.getElementById("cart-count");
  badge.innerText = sacola.length;

  if (sacola.length === 0) {
    container.innerHTML = `<p class="empty-cart-msg">Sua sacola está vazia no momento.</p>`;
  } else {
    container.innerHTML = sacola
      .map(
        (item) => `
        <div class="cart-item">
          <div>
            <strong>${item.nome}</strong>
            <div><small>Tam: ${item.tamanho} | R$ ${item.preco.toFixed(2).replace(".", ",")}</small></div>
          </div>
          <button class="cart-item-remove" onclick="removerSacola(${item.uid})">Remover</button>
        </div>`
      )
      .join("");
  }

  const subtotal = sacola.reduce((acc, item) => acc + item.preco, 0);
  const desconto = descontoAtivo ? subtotal * 0.15 : 0;
  const total = subtotal - desconto;

  document.getElementById("cart-subtotal").innerText = `R$ ${subtotal.toFixed(2).replace(".", ",")}`;
  document.getElementById("cart-discount").innerText = `- R$ ${desconto.toFixed(2).replace(".", ",")}`;
  document.getElementById("cart-total").innerText = `R$ ${total.toFixed(2).replace(".", ",")}`;
  document.getElementById("discount-row").style.display = descontoAtivo ? "flex" : "none";
}

function aplicarCupom() {
  const input = document.getElementById("coupon-input").value.trim().toUpperCase();
  if (input === "MOLEKINHA15") {
    descontoAtivo = true;
    atualizarSacola();
    mostrarToast("Cupom MOLEKINHA15 aplicado com sucesso!");
  } else {
    mostrarToast("Cupom inválido. Tente MOLEKINHA15.");
  }
}

function copiarCupom() {
  navigator.clipboard?.writeText("MOLEKINHA15");
  mostrarToast("Cupom MOLEKINHA15 copiado!");
}

function finalizarCompra() {
  if (sacola.length === 0) {
    mostrarToast("Adicione pelo menos um calçado antes de finalizar.");
    return;
  }
  sacola = [];
  descontoAtivo = false;
  atualizarSacola();
  toggleCart();
  mostrarToast("Pedido realizado com sucesso! 💜");
}

/* =========================================
   ÁREA DO CLIENTE (LOGIN / CADASTRO)
   ========================================= */
function switchAuthTab(tab, botao) {
  document.querySelectorAll(".auth-tab").forEach((t) => t.classList.remove("active"));
  botao.classList.add("active");

  document.getElementById("login-form").style.display = tab === "login" ? "block" : "none";
  document.getElementById("register-form").style.display = tab === "register" ? "block" : "none";
}

function entrarPainel(nome, email) {
  document.getElementById("auth-view").style.display = "none";
  document.getElementById("dashboard-view").style.display = "block";
  document.getElementById("user-name-display").innerText = nome;
  document.getElementById("user-email-display").innerText = email;
  document.getElementById("nav-user-label").innerText = nome.split(" ")[0];
}

function fazerLogin(event) {
  event.preventDefault();
  const email = document.getElementById("login-email").value;
  const nome = email.split("@")[0];
  entrarPainel(nome.charAt(0).toUpperCase() + nome.slice(1), email);
  mostrarToast("Bem-vinda de volta à Molekinha!");
}

function fazerCadastro(event) {
  event.preventDefault();
  const nome = document.getElementById("reg-nome").value;
  const email = document.getElementById("reg-email").value;
  entrarPainel(nome, email);
  mostrarToast("Conta criada com sucesso!");
}

function loginDemonstracao() {
  entrarPainel("Camila Monteiro", "camila.vip@molekinha.com.br");
  mostrarToast("Acesso rápido ativado!");
}

function fazerLogout() {
  document.getElementById("auth-view").style.display = "block";
  document.getElementById("dashboard-view").style.display = "none";
  document.getElementById("nav-user-label").innerText = "Entrar";
  mostrarToast("Você saiu da sua conta.");
}

function irParaCliente() {
  document.getElementById("area-cliente").scrollIntoView({ behavior: "smooth" });
}

/* =========================================
   NOTIFICAÇÕES (TOAST) E INICIALIZAÇÃO
   ========================================= */
function mostrarToast(mensagem) {
  const toast = document.getElementById("toast");
  toast.innerText = mensagem;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 3000);
}

// Carrega os produtos assim que a página abre
renderizarProdutos(produtos);