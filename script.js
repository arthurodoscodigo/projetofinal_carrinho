// ==========================
// VARIÁVEIS GLOBAIS
// ==========================

let productList;
let cartList;
let totalEl;

let cartCount;
let miniList;
let miniTotal;

let btnFinalizar;
let mensagemCompra;

let popup;
let popupCartList;
let popupTotal;
let btnConfirmarCompra;
let btnCancelarCompra;
let btnFecharPopup;

let carrinho = [];


// ==========================
// DADOS DOS PRODUTOS
// ==========================

const produtos = [
  { id: 1, nome: "Smartphone", preco: 1500, imagem: "iphone.webp" },
  { id: 2, nome: "Camiseta", preco: 80, imagem: "camisa.webp" },
  { id: 3, nome: "Relógio", preco: 250, imagem: "relogio.webp" }
];


// ==========================
// RENDERIZAÇÃO DOS PRODUTOS
// ==========================

function renderizarProdutos() {
  productList.innerHTML = "";

  produtos.forEach(produto => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <img src="${produto.imagem}" alt="${produto.nome}">
      <h3>${produto.nome}</h3>
      <p>R$ ${produto.preco}</p>
      <button>Adicionar ao carrinho</button>
    `;

    card.querySelector("button").addEventListener("click", () => {
      adicionarAoCarrinho(produto.id);
    });

    productList.appendChild(card);
  });
}


// ==========================
// ADICIONAR PRODUTO AO CARRINHO
// ==========================

function adicionarAoCarrinho(id) {
  const produto = produtos.find(p => p.id === id);
  carrinho.push(produto);
  salvarCarrinho();
}


// ==========================
// RENDERIZAÇÃO DO CARRINHO PRINCIPAL
// ==========================

function renderizarCarrinho() {
  cartList.innerHTML = "";

  let total = 0;

  carrinho.forEach((item, index) => {
    total += item.preco;

    const li = document.createElement("li");
    li.innerHTML = `
      ${item.nome} - R$ ${item.preco}
      <button id="remover">Remover</button>
    `;

    li.querySelector("button").addEventListener("click", () => {
      carrinho.splice(index, 1);
      salvarCarrinho();
    });

    cartList.appendChild(li);
  });

  totalEl.textContent = `Total: R$ ${total}`;
}


// ==========================
// MINI CARRINHO
// ==========================

function atualizarMiniCarrinho() {
  cartCount.textContent = carrinho.length;
  miniList.innerHTML = "";

  let total = 0;

  carrinho.forEach(item => {
    total += item.preco;

    const li = document.createElement("li");
    li.textContent = `${item.nome} - R$ ${item.preco}`;

    miniList.appendChild(li);
  });

  miniTotal.textContent = `Total: R$ ${total}`;
}


// ==========================
// POP-UP / FINALIZAR COMPRA
// ==========================

function abrirModalRevisao() {
  if (carrinho.length === 0) {
    mensagemCompra.textContent = "Seu carrinho está vazio!";
    mensagemCompra.style.color = "red";
    return;
  }

  mensagemCompra.textContent = "";
  popupCartList.innerHTML = "";

  let total = 0;

  carrinho.forEach(item => {
    total += item.preco;
    const li = document.createElement("li");
    li.textContent = `${item.nome} - R$ ${item.preco}`;
    popupCartList.appendChild(li);
  });

  popupTotal.textContent = `Total: R$ ${total}`;
  popup.showModal();
}

function confirmarCompra() {
  mensagemCompra.textContent = "Compra realizada com sucesso!";
  mensagemCompra.style.color = "green";

  carrinho = [];
  salvarCarrinho();
  popup.close();
}


// ==========================
// PERSISTÊNCIA (LOCALSTORAGE)
// ==========================

function salvarCarrinho() {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
  renderizarCarrinho();
  atualizarMiniCarrinho();
}


// ==========================
// INICIALIZAÇÃO DO SISTEMA
// ==========================

document.addEventListener("DOMContentLoaded", () => {
  productList = document.getElementById("product-list");
  cartList = document.getElementById("cart-list");
  totalEl = document.getElementById("total");

  cartCount = document.getElementById("cart-count");
  miniList = document.getElementById("mini-cart-list");
  miniTotal = document.getElementById("mini-total");

  btnFinalizar = document.getElementById("finalizar-compra");
  mensagemCompra = document.getElementById("mensagem-compra");

  popup = document.getElementById("popup");
  popupCartList = document.getElementById("popup-cart-list");
  popupTotal = document.getElementById("popup-total");
  btnConfirmarCompra = document.getElementById("confirmar-compra");
  btnCancelarCompra = document.getElementById("cancelar-compra");
  btnFecharPopup = document.getElementById("fechar-popup");

  carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

  renderizarProdutos();
  renderizarCarrinho();
  atualizarMiniCarrinho();

  btnFinalizar.addEventListener("click", abrirModalRevisao);
  btnConfirmarCompra.addEventListener("click", confirmarCompra);

  btnCancelarCompra.addEventListener("click", () => {
    popup.close();
  });

  btnFecharPopup.addEventListener("click", () => {
    popup.close();
  });

  popup.addEventListener("click", (event) => {
    if (event.target === popup) {
      popup.close();
    }
  });
});