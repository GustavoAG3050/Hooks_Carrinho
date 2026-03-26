import { useLocalSearchParams } from "expo-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Button,
  Keyboard,
  Platform,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useCartContext } from "../context/CartContext";
import { produtos } from "../data/produtos";

export default function ProdutoDetalhe() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { adicionarAoCarrinho } = useCartContext();

  const produto = useMemo(() => produtos.find((p) => p.id === String(id)), [id]);

  const [quantidade, setQuantidade] = useState("1");
  const inputRef = useRef<TextInput>(null);

  useEffect(() => {
    if (inputRef.current && Platform.OS !== "web") {
      inputRef.current.focus();
    }
  }, []);

  if (!produto) {
    return (
      <View style={styles.container}>
        <Text style={styles.title}>Produto não encontrado</Text>
      </View>
    );
  }

  const handleAdd = () => {
    const qtd = Number(quantidade) || 1;
    adicionarAoCarrinho(produto, qtd);
    setQuantidade("1");
    Keyboard.dismiss();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{produto.nome}</Text>
      <Text>ID: {produto.id}</Text>
      <Text style={styles.price}>R$ {produto.preco.toFixed(2)}</Text>

      <View style={styles.row}>
        <Text>Quantidade:</Text>
        <TextInput
          style={styles.input}
          keyboardType="numeric"
          value={quantidade}
          onChangeText={setQuantidade}
          ref={inputRef}
        />
      </View>

      <Button title="Adicionar ao carrinho" onPress={handleAdd} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 8,
  },
  price: {
    fontSize: 20,
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    marginBottom: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#666",
    borderRadius: 6,
    padding: 8,
    width: 80,
  },
});
