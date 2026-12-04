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
        backgroundColor: colors.background
    },
    content: {
        flex: 1,
        paddingHorizontal: 18,
        paddingTop: 8,
    },
    title: {
        color: colors.text,
        fontSize: 28,
        fontWeight: "900",
        marginBottom: 16,
    },
    grid: {
        paddingBottom: 28,
    },

    emptyState: { 
        minHeight: 360, 
        alignItems: "center", 
        justifyContent: "center",
    },

    emptyTitle: { 
        color: colors.text, 
        fontSize: 20, 
        fontWeight: "900", 
        marginTop: 12,
    },
    emptyText: { 
        color: colors.muted, 
        marginTop: 6,
    },
})