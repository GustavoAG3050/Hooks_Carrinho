import { Link } from "expo-router";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useCartContext } from "./context/CartContext";

export default function CartScreen() {
  const { itens, total } = useCartContext();

  return (

    <View style={styles.container}>

      <Text style={styles.titulo}>Carrinho</Text>

      {itens.length === 0 ? (
        <View style={styles.emptyContainer}>

          <Text style={styles.emptyText}>Carrinho vaz
            io</Text>
          <Link href="/" style={styles.backLink}>
            Voltar para produtos

          </Link>

        </View>
      ) : (
        <>
          <FlatList

            data={itens}


            keyExtractor={(item) => item.id}

            renderItem={({ item }) => (

              <View style={styles.item}> 
                <Text style={styles.nome}>{item.nome}</Text>

                <Text>Quantidade: {item.quantidade}</Text>

                <Text>Subtotal: R$ {(item.preco * item.quantidade).toFixed(2)}</Text>
              </View>
            )}
          />
          <View style={styles.totalContainer}>

            <Text style={styles.totalText}>Total: R$ {total.toFixed(2)}</Text>

          </View>
        </>
      )}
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
    marginBottom: 16,

  },

  item: {

    padding: 12,
    borderWidth: 1,

    borderColor: "#ccc",

    borderRadius: 8,

    marginBottom: 10,

  },

  nome: {
    fontSize: 18,
    fontWeight: "600",
  },

  totalContainer: {
    marginTop: 16,
    alignItems: "flex-end",
  },

  totalText: {
    fontSize: 18,
    fontWeight: "bold",

  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",

  },


  emptyText: {

    fontSize: 16,
    marginBottom: 12,
  },

  backLink: {

    color: "blue",
  },

});
