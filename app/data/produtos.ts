export type Produto = {
  id: string;
  nome: string;
  preco: number;
};

export const produtos: Produto[] = [
  { id: "1", nome: "Coca 5 Litros", preco: 49 },
  { id: "2", nome: "Coxinha de Tanajura", preco: 39 },
  { id: "3", nome: "RTX 5090", preco: 49000 },
  { id: "4", nome: "Ryzen 7 5700", preco: 2599 },
  { id: "5", nome: "Shampoo 500ml", preco: 15 },
  { id: "6", nome: "Pré Treino 1kg", preco: 99 },
  { id: "7", nome: "GTA 6", preco: 599 },
];
