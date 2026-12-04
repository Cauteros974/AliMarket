import { Ionicons } from "@expo/vector-icons";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import { useShopStore } from "../store/useShopStore";
import { colors } from "../theme/colors";


type Props = {
  navigation: any;
};

export default function FavoritesScreen({navigation}: Props) {
    const favoriteIds = useShopStore((state) => state.favoriteIds);
    const toggleFavorite = useShopStore((state) => state.toggleFavorite);

    const favorites = products.filter((product) => favoriteIds.includes(product.id));

    return(
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <View>
                        <Text style={styles.eyebrow}>YOUR COLLECTION</Text>
                        <Text style={styles.title}>Saved products</Text>
                        <Text style={styles.subtitle}>
                            Your favourite items in one place
                        </Text>
                    </View>

                    <View style={styles.countContainer}>
                        <Ionicons name="heart" size={17} color={colors.primary} />
                        <Text style={styles.countText}>{favorites.length}</Text>
                    </View>
                </View>

                {favorites.length > 0 && (
                    <View style={styles.infoCard}>
                        <View style={styles.infoIcon}>
                            <Ionicons
                                name="bookmark-outline"
                                size={19}
                                color={colors.primary}
                            />
                        </View>

                        <View style={styles.infoContent}>
                            <Text style={styles.infoTitle}>Your personal wishlist</Text>
                            <Text style={styles.infoText}>
                                Keep interesting products here and come back to them anytime.
                            </Text>
                        </View>
                    </View>
                )}

                <FlatList
                    data={favorites}
                    keyExtractor={(item) => item.id}
                    numColumns={2}
                    showsVerticalScrollIndicator={false}
                    columnWrapperStyle={styles.grid}
                    contentContainerStyle={[
                        styles.listContent,
                        favorites.length === 0 && styles.emptyListContent,
                    ]}
                    ListEmptyComponent={
                         <View style={styles.emptyState}>
                            <View style={styles.emptyIcon}>
                                <Ionicons
                                    name="heart-outline"
                                    size={38}
                                    color={colors.primary}
                                />
                            </View>

                            <Text style={styles.emptyTitle}>Nothing saved yet</Text>

                             <Text style={styles.emptyText}>
                                Explore the catalog and tap the heart icon on products you like.
                                They will appear here.
                            </Text>

                            <Pressable
                                style={styles.exploreButton}
                                onPress={() => navigation.navigate("MainTabs", {
                                    screen: "Catalog",
                                })}
                            >
                                <Text style={styles.exploreButtonText}>Explore products</Text>
                                <Ionicons
                                    name="arrow-forward"
                                    size={17}
                                    color={colors.white}
                                />
                            </Pressable>
                        </View>
                    }
                    renderItem={({item}) => (
                        <ProductCard
                            product={item}
                            isFavorite
                            onPress={() => 
                                navigation.navigate("ProductDetails", {
                                    productId: item.id,
                                })
                            }
                            onToggleFavorite={() => toggleFavorite(item.id)}
                        />
                    )}
                >

                </FlatList>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: 18,
    paddingTop: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 20,
  },
  eyebrow: {
    color: colors.primary,
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.4,
    marginBottom: 5,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: "900",
  },
  subtitle: {
    color: colors.muted,
    fontSize: 12,
    marginTop: 5,
  },
  countContainer: {
    minWidth: 52,
    height: 42,
    paddingHorizontal: 12,
    borderRadius: 15,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 7,
  },
  countText: {
    color: colors.text,
    fontSize: 14,
    fontWeight: "900",
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 18,
    marginBottom: 18,
    gap: 12,
  },
  infoIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: colors.surfaceSoft,
    alignItems: "center",
    justifyContent: "center",
  },
  infoContent: {
    flex: 1,
  },
  infoTitle: {
    color: colors.text,
    fontSize: 13,
    fontWeight: "800",
  },
  infoText: {
    color: colors.muted,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 4,
  },
  listContent: {
    paddingBottom: 28,
  },
  emptyListContent: {
    flexGrow: 1,
  },
  grid: {
    gap: 12,
    marginBottom: 12,
  },
  emptyState: {
    flex: 1,
    minHeight: 400,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 22,
  },
  emptyIcon: {
    width: 82,
    height: 82,
    borderRadius: 28,
    backgroundColor: colors.surfaceSoft,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 18,
  },
  emptyTitle: {
    color: colors.text,
    fontSize: 21,
    fontWeight: "900",
  },
  emptyText: {
    color: colors.muted,
    fontSize: 13,
    lineHeight: 20,
    textAlign: "center",
    marginTop: 9,
  },
  exploreButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 9,
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 13,
    borderRadius: 15,
    marginTop: 22,
  },
  exploreButtonText: {
    color: colors.white,
    fontSize: 13,
    fontWeight: "800",
  },
});