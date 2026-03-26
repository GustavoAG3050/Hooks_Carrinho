import React, { createContext, ReactNode, useCallback, useMemo, useState } from "react";
import { Produto } from "../data/produtos";


export type ItemCarrinho = Produto & {

  quantidade: number;

};

export type CartContextValue = {


  itens: ItemCarrinho[];

  total: number;


  adicionarAoCarrinho: (produto: Produto, quantidade?: number) => void;


};

const CartContext = createContext<CartContextValue | undefined>(undefined);


export function useCartContext(): CartContextValue {

  const context = React.useContext(CartContext);
  

  if (!context) {

    throw new Error("useCartContext precisa ser usado dentro deCartProvider");
  }

  return context;
}

type CartProviderProps = {

  children: ReactNode;

};

export default function CartProvider({ children }: CartProviderProps) {

  const [itens, setItens] = useState<ItemCarrinho[]>([]);


  const adicionarAoCarrinho = useCallback((produto: Produto, quantidade = 1) => {

    setItens((prevItens) => {

      const idx = prevItens.findIndex((item) => item.id === produto.id);

      if (idx >= 0) {

        const novo = [...prevItens];

        novo[idx] = {

          ...novo[idx],

          quantidade: novo[idx].quantidade + quantidade,

        };
        return novo;
      }

      return [...prevItens, { ...produto, quantidade }];
    });

  }, []);


  const total = useMemo(() => {


    return itens.reduce((soma, item) => soma + item.preco * item.quantidade, 0);


  }, [itens]);


  const value = useMemo(

    
    () => ({ itens, total, adicionarAoCarrinho }),


    [itens, total, adicionarAoCarrinho]

  );


  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}
