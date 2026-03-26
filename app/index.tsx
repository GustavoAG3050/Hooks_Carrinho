import { Link } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { useCartContext } from "./context/CartContext";
import { produtos } from "./data/produtos";

export default function Index() {
  const { itens, total, adicionarAoCarrinho } = useCartContext();

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Produtos em Venda</Text>
      <View style={styles.topRow}>
        <Text style={styles.subtitulo}>Valor Total: R$ {total.toFixed(2)}</Text>
        <Link href="/cart" style={styles.cartButton}>
          <Text style={styles.cartButtonText}>Ir ao carrinho ({itens.length})</Text>
        </Link>
      </View>
      <Text style={styles.subtitulo}>Produtos no carrinho: {itens.length}</Text>
      <FlatList
        data={produtos}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.produtoItem}>
            <Text style={styles.nome}>{item.nome}</Text>
            <Text>R$ {item.preco.toFixed(2)}</Text>
            <View style={styles.actions}>
              <Link href={`/produto/${item.id}`} style={styles.link}>
                Ver detalhe
              </Link>
              <Pressable
                onPress={() => adicionarAoCarrinho(item)}
                style={styles.button}
              >
                <Text style={styles.buttonText}>Adicionar</Text>
              </Pressable>
            </View>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  titulo: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitulo: {
    fontSize: 16,
  },
  produtoItem: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  nome: {
    fontSize: 18,
    fontWeight: "600",
  },
  topRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  cartButton: {
    backgroundColor: "#1976d2",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
  },
  cartButtonText: {
    color: "white",
    fontWeight: "bold",
  },
  actions: {
    marginTop: 8,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  link: {
    color: "blue",
  },
  button: {
    backgroundColor: "#1976d2",
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
});
