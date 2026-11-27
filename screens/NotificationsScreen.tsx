import { Ionicons } from "@expo/vector-icons";
import * as Notifications from "expo-notifications";
import { useState } from "react";
import { ActivityIndicator, Alert, FlatList, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useShopStore } from "../store/useShopStore";
import { colors } from "../theme/colors";
import { formatDate } from "../utils/format";

export default function NotificationsScreen() {
    const notifications = useShopStore((state) => state.notifications);
    const markNotificationRead = useShopStore((state) => state.markNotificationRead);
    const [sendingPush, setSendingPush] = useState(false);

    const unreadCount = notifications.filter(
        (item) => !item.read
    ).length;

    async function sendDemoPush() {
        if (sendingPush) return;

        try {
            setSendingPush(true);

            const permission =
                await Notifications.requestPermissionsAsync();

            if (!permission.granted) {
                Alert.alert(
                    "Permission required",
                    "Allow notifications in your device settings to receive the demo push."
                );
                return;
            }

            await Notifications.scheduleNotificationAsync({
                content: {
                    title: "AliMarket sale",
                    body: "Your demo push notification is working!",
                    sound: true,
                },
                trigger: null,
            });

            Alert.alert(
                "Notification sent",
                "Your demo push notification was scheduled successfully."
            );
        } catch (error) {
            console.error("Demo notification error:", error);

            Alert.alert(
                "Something went wrong",
                "The demo notification could not be sent."
            );
        } finally {
            setSendingPush(false);
        }
    }

    function renderNotification ({
        item, 
    } : {
        item: (typeof notifications)[number];
    }) {
        const unread = !item.read;
        
        return (
            <Pressable
                onPress={() => {
                    if (unread) {
                        markNotificationRead(item.id);
                    }
                }}
                style={({ pressed }) => [
                    styles.notificationCard,
                    unread && styles.unreadCard,
                    pressed && styles.pressedCard,
                ]}
            >
                <View
                    style={[
                        styles.notificationIcon,
                        unread && styles.unreadIcon,
                    ]}
                >
                    <Ionicons 
                        name="notifications-outline"
                        size={21}
                        color={unread ? colors.primary : colors.muted}
                    />
                </View>

                <View style={styles.notificationContent}>
                    <View style={styles.notificationHeader}>
                        <Text
                            numberOfLines={2}
                            style={styles.notificationTitle}
                        >
                            {item.title}
                        </Text>

                        {unread && <View style={styles.unreadDot} />}
                    </View>

                    <Text style={styles.notificationMessage}>
                        {item.message}
                    </Text>

                    <View style={styles.notificationFooter}>
                        <View style={styles.dateRow}>
                            <Ionicons 
                                name="time-outline"
                                size={13}
                                color={colors.muted}
                            />

                            <Text style={styles.dateText}>
                                {formatDate(item.date)}
                            </Text>
                        </View>

                        <Text
                            style={[
                                styles.readLabel,
                                unread && styles.unreadLabel,
                            ]}
                        >
                            {unread ? "New" : "Read"}
                        </Text>
                    </View>
                </View>
            </Pressable>
        )
    }

    return(
        <SafeAreaView style={styles.safeArea}>
            <FlatList 
                data={notifications}
                keyExtractor={(item) => item.id}
                renderItem={renderNotification}
                showsVerticalScrollIndicator={false}
                contentContainerStyle={[
                    styles.content,
                    notifications.length === 0 && styles.emptyContent,
                ]}
                ListHeaderComponent={
                    <View>
                        {/* Header */}
                        <View style={styles.header}>
                            <View>
                                <Text style={styles.title}>
                                    Notifications
                                </Text>

                                <Text style={styles.subtitle}>
                                    Stay updated with AliMarket
                                </Text>
                            </View>

                            <View style={styles.headerIcon}>
                                <Ionicons
                                    name="notifications-outline"
                                    size={24}
                                    color={colors.primary}
                                />

                                {unreadCount > 0 && (
                                    <View style={styles.headerBadge}>
                                        <Text style={styles.headerBadgeText}>
                                            {unreadCount > 99
                                                ? "99+"
                                                : unreadCount}
                                        </Text>
                                    </View>
                                )}
                            </View>
                        </View>

                        <View style={styles.summaryCard}>
                            <View style={styles.summaryIcon}>
                                <Ionicons
                                    name="mail-unread-outline"
                                    size={22}
                                    color={colors.primary}
                                />
                            </View>

                            <View style={styles.summaryInfo}>
                                <Text style={styles.summaryValue}>
                                    {unreadCount}
                                </Text>

                                <Text style={styles.summaryLabel}>
                                    Unread notifications
                                </Text>
                            </View>

                            <View style={styles.summaryDivider} />

                            <View style={styles.summaryInfo}>
                                <Text style={styles.summaryValue}>
                                    {notifications.length}
                                </Text>

                                <Text style={styles.summaryLabel}>
                                    Total messages
                                </Text>
                            </View>
                        </View>

                        {/* Demo push */}
                        <View style={styles.pushCard}>
                            <View style={styles.pushInfo}>
                                <Text style={styles.pushTitle}>
                                    Test notifications
                                </Text>

                                <Text style={styles.pushDescription}>
                                    Send a sample push notification to your device.
                                </Text>
                            </View>

                            <Pressable>
                                {sendingPush ? (
                                    <ActivityIndicator
                                        color={colors.white}
                                        size="small"
                                    />
                                ) : (
                                    <>
                                        <Ionicons
                                            name="paper-plane-outline"
                                            size={17}
                                            color={colors.white}
                                        />

                                        <Text style={styles.pushButtonText}>
                                            Send
                                        </Text>
                                    </>
                                )}
                            </Pressable>
                        </View>

                        <View style={styles.sectionHeader}>
                            <Text style={styles.sectionTitle}>
                                Recent activity
                            </Text>
                        </View>
                    </View>
                }
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <Ionicons name="notifications-outline" size={48} color={colors.primary} />
                        <Text style={styles.emptyTitle}>No notifications</Text>
                        <Text style={styles.emptyText}>Sales and order updates will appear here.</Text>
                    </View>
                }
                renderItem={({item}) => (
                    <Pressable 
                        onPress={() => markNotificationRead(item.id)}
                        style={[styles.card, !item.read && styles.unreadCard]}
                    >
                        <View style={styles.rowBetween}>
                            <Text style={styles.cardTitle}>{item.title}</Text>
                            {!item.read ? <View style={styles.date}/> : null}
                        </View>

                        <Text style={styles.message}>{item.message}</Text>
                        <Text style={styles.date}>{formatDate(item.date)}</Text>
                    </Pressable>
                )}
            />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        padding: 18,
        paddingBottom: 28
    },
    title: {
        color: colors.text,
        fontSize: 28,
        fontWeight: "900",
        marginBottom: 16,
    },
    card: {
        backgroundColor: colors.surface,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: colors.border,
        padding: 16,
        marginBottom: 12,
    },
    unreadCard: { 
        borderColor: colors.primary 
    },
    rowBetween: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 12,
    },
    cardTitle: {
        color: colors.text,
        fontSize: 17,
        fontWeight: "900",
        flex: 1,
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
        backgroundColor: colors.primary,
    },
    message: {
        color: colors.primary,
        lineHeight: 21,
        fontWeight: "700",
        marginTop: 8
    },
    date: {
        color: colors.primary,
        fontSize: 12,
        fontWeight: "900",
        marginTop: 10,
    },
    emptyState: {
        minHeight: 420,
        alignItems: "center",
        justifyContent: "center"
    },
    emptyTitle: {
        color: colors.text,
        fontSize: 20,
        fontWeight: "900",
        marginTop: 12,
    },
    emptyText: { 
        color: colors.muted, 
        marginTop: 6 
    },
    pushButton: {
        height: 48,
        borderRadius: 16,
        backgroundColor: colors.primary,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 14,
    },
    pushText: {
        color: colors.white,
        fontWeight: "900"
    }
});