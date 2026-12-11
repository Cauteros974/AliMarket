import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { FlatList, Image, Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { SafeAreaView } from "react-native-safe-area-context";
import ProductCard from "../components/ProductCard";
import { products, sellers } from "../data/products";
import { RootStackParamList } from "../navigation/types";
import { useShopStore } from "../store/useShopStore";
import { colors } from "../theme/colors";

type Props = NativeStackScreenProps<RootStackParamList, "Seller">;

export default function SellerScreen({navigation, route}: Props) {
    const seller = sellers.find((item) => item.id === route.params.sellerId);
    const favoriteIds = useShopStore((state) => state.favoriteIds);
    const toggleFavorite = useShopStore((state) => state.toggleFavorite);
    
    const sellerProducts = products.filter(
        (product) => product.sellerId === route.params.sellerId
    );

    if (!seller) {
        return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.emptyState}>
                <View style={styles.emptyIcon}>
                    <Ionicons 
                        name="storefront-outline"
                        size={38}
                        color={colors.primary}
                    />
                </View>
                <Text style={styles.emptyTitle}>Seller not found</Text>
                <Text style={styles.emptyText}>
                    This store may no longer be available.
                </Text>
            </View>
        </SafeAreaView>
        );
    }

    return(
        <SafeAreaView style={styles.safeArea}>
            <FlatList 
                data={sellerProducts}
                keyExtractor={(item) => item.id}
                numColumns={2}
                columnWrapperStyle={styles.gridRow}
                contentContainerStyle={styles.content}
                ListHeaderComponent={
                    <View>
                        <View style={styles.header}>
                            <View>
                                <Text style={styles.eyebrow}>MARKETPLACE</Text>
                                <Text style={styles.pageTitle}>Store profile</Text>
                            </View>
                        </View>

                        <View style={styles.storeIcon}>
                            <Ionicons
                                name="storefront-outline"
                                size={21}
                                color={colors.primary}
                            />
                        </View>

                        <View style={styles.sellerCard}>
                            <View style={styles.sellerTop}>
                                {seller.logo ? (
                                    <Image 
                                        source={{ uri: seller.logo }}
                                        style={styles.avatar}
                                    />
                                ) : (
                                    <View style={styles.avatarPlaceholder}>
                                        <Text style={styles.avatarPlaceholderText}>
                                            {seller.name.charAt(0).toUpperCase()}
                                        </Text>
                                    </View>
                                )}

                                <View style={styles.sellerInfo}>
                                    <View style={styles.verifiedRow}>
                                        <Text style={styles.name}>{seller.name}</Text>
                                        <Ionicons
                                            name="checkmark-circle"
                                            size={17}
                                            color={colors.primary}
                                        />
                                    </View>

                                    <View style={styles.ratingRow}>
                                        <Ionicons name="star" size={14} color="#F5A623" />
                                        <Text style={styles.ratingText}>
                                            {seller.rating}
                                        </Text>
                                        <Text style={styles.ratingDivider}>·</Text>
                                        <Text style={styles.salesText}>
                                            {seller.sales.toLocaleString("en-US")} sales
                                        </Text>
                                    </View>
                                </View>
                            </View>

                            <Text style={styles.description}>
                                {seller.description}
                            </Text>

                            <View style={styles.divider} />

                            <View style={styles.statsRow}>
                                <View style={styles.statItem}>
                                    <Text style={styles.statValue}>
                                        {sellerProducts.length}
                                    </Text>

                                    <Text style={styles.statLabel}>Products</Text>
                                </View>

                                <View style={styles.statDivider} />

                                <View style={styles.statItem}>
                                    <Text style={styles.statValue}>
                                        {seller.sales.toLocaleString("en-US")}
                                    </Text>
                                    <Text style={styles.statLabel}>Sales</Text>
                                </View>

                                <View style={styles.statDivider} />

                                <View style={styles.statItem}>
                                    <View style={styles.ratingStat}>
                                        <Ionicons
                                            name="star"
                                            size={13}
                                            color="#F5A623"
                                        />
                                        <Text style={styles.statValue}>
                                            {seller.rating}
                                        </Text>
                                    </View>
                                    <Text style={styles.statLabel}>Rating</Text>
                                </View>
                            </View>
                        </View>

                        <View style={styles.productsHeader}>
                            <View>
                                <Text style={styles.sectionTitle}>Store products</Text>
                                <Text style={styles.sectionSubtitle}>
                                    Explore everything from this store
                                </Text>
                            </View>

                            <View style={styles.productCount}>
                                <Text style={styles.productCountText}>
                                    {sellerProducts.length}
                                </Text>
                            </View>
                        </View>
                    </View>
                }

                ListEmptyComponent={
                    <View style={styles.emptyProducts}>
                        <Ionicons 
                            name="cube-outline"
                            size={36}
                            color={colors.muted}
                        />
                        <Text style={styles.emptyProductsTitle}>
                            No products available
                        </Text>
                        <Text style={styles.emptyProductsText}>
                            This store has not added any products yet.
                        </Text>
                    </View>
                }

                renderItem={({ item }) => (
                    <ProductCard
                        product={item}
                        isFavorite={favoriteIds.includes(item.id)}
                        onPress={() => navigation.navigate("ProductDetails", { productId: item.id })}
                        onToggleFavorite={() => toggleFavorite(item.id)}
                    />
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: { 
        flex: 1, 
        backgroundColor: colors.background 
    },
    content: { 
        padding: 18, 
        paddingBottom: 28
    },
    sellerCard: {
        backgroundColor: colors.surface,
        borderRadius: 22,
        borderWidth: 1,
        borderColor: colors.border,
        padding: 16,
        marginBottom: 16,
        flexDirection: "row",
        gap: 14,
    },
    avatar: {
        width: 76,
        height: 76,
        borderRadius: 16
    },
    sellerInfo: {
        flex: 1,
    },
    name: {
        color: colors.text,
        fontSize: 22,
        fontWeight: "900",
    },
    meta: {
        color: colors.primary,
        fontWeight: "900",
        marginTop: 6,
    },
    description: {
        color: colors.muted,
        marginTop: 8,
        lineHeight: 20,
        fontWeight: "700",
    },
    followButton: {
        alignSelf: "flex-start",
        backgroundColor: colors.primary,
        borderRadius: 999,
        paddingHorizontal: 14,
        paddingVertical: 9,
        marginTop: 12,
    },
    followText: {
        color: colors.white,
        fontWeight: "900",
    },
    gridRow: {
        gap: 12,
        marginBottom: 12,
    },
    emptyState: {
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
    },
    emptyTitle: {
        color: colors.text,
        fontSize: 22,
        fontWeight: "900",
    },
    avatarPlaceholder: {
        width: 76,
        height: 76,
        borderRadius: 16,
        backgroundColor: colors.primary,
        alignItems: "center",
        justifyContent: "center",
    },

    avatarPlaceholderText: {
        color: colors.white,
        fontSize: 28,
        fontWeight: "900",
    },
})