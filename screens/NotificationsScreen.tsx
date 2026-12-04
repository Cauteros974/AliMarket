
import { Ionicons } from "@expo/vector-icons";
import * as Notifications from "expo-notifications";
import { useState } from "react";
import {
    ActivityIndicator,
    Alert,
    FlatList,
    Pressable,
    StyleSheet,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useShopStore } from "../store/useShopStore";
import { colors } from "../theme/colors";
import { formatDate } from "../utils/format";

export default function NotificationsScreen() {
    const notifications = useShopStore(
        (state) => state.notifications
    );

    const markNotificationRead = useShopStore(
        (state) => state.markNotificationRead
    );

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

    function renderNotification({
        item,
    }: {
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
        );
    }

    return (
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

                        {/* Unread summary */}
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

                            <Pressable
                                onPress={sendDemoPush}
                                disabled={sendingPush}
                                style={[
                                    styles.pushButton,
                                    sendingPush && styles.disabledButton,
                                ]}
                            >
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

                            <Text style={styles.sectionCount}>
                                {notifications.length} messages
                            </Text>
                        </View>
                    </View>
                }
                ListEmptyComponent={
                    <View style={styles.emptyState}>
                        <View style={styles.emptyIcon}>
                            <Ionicons
                                name="notifications-off-outline"
                                size={43}
                                color={colors.primary}
                            />
                        </View>

                        <Text style={styles.emptyTitle}>
                            No notifications yet
                        </Text>

                        <Text style={styles.emptyText}>
                            Sales, promotions and order updates will appear here.
                        </Text>
                    </View>
                }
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
        paddingHorizontal: 18,
        paddingTop: 12,
        paddingBottom: 30,
    },

    emptyContent: {
        flexGrow: 1,
    },

    header: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: 20,
    },

    title: {
        color: colors.text,
        fontSize: 28,
        fontWeight: "900",
    },

    subtitle: {
        color: colors.muted,
        fontSize: 13,
        marginTop: 5,
    },

    headerIcon: {
        width: 48,
        height: 48,
        borderRadius: 16,
        backgroundColor: colors.surfaceSoft,
        alignItems: "center",
        justifyContent: "center",
        position: "relative",
    },

    headerBadge: {
        position: "absolute",
        right: -4,
        top: -4,
        minWidth: 19,
        height: 19,
        borderRadius: 10,
        backgroundColor: colors.primary,
        borderWidth: 2,
        borderColor: colors.background,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 3,
    },

    headerBadgeText: {
        color: colors.white,
        fontSize: 8,
        fontWeight: "900",
    },

    summaryCard: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 20,
        padding: 16,
        marginBottom: 15,
    },

    summaryIcon: {
        width: 44,
        height: 44,
        borderRadius: 14,
        backgroundColor: colors.surfaceSoft,
        alignItems: "center",
        justifyContent: "center",
        marginRight: 12,
    },

    summaryInfo: {
        flex: 1,
        gap: 4,
    },

    summaryValue: {
        color: colors.text,
        fontSize: 18,
        fontWeight: "900",
    },

    summaryLabel: {
        color: colors.muted,
        fontSize: 10,
        fontWeight: "700",
    },

    summaryDivider: {
        width: 1,
        height: 37,
        backgroundColor: colors.border,
        marginHorizontal: 12,
    },

    pushCard: {
        backgroundColor: colors.surface,
        borderWidth: 1,
        borderColor: colors.border,
        borderRadius: 19,
        padding: 15,
        marginBottom: 25,
        gap: 13,
    },

    pushInfo: {
        gap: 5,
    },

    pushTitle: {
        color: colors.text,
        fontSize: 15,
        fontWeight: "900",
    },

    pushDescription: {
        color: colors.muted,
        fontSize: 12,
        lineHeight: 18,
    },

    pushButton: {
        height: 43,
        borderRadius: 13,
        backgroundColor: colors.primary,
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "center",
        gap: 8,
    },

    pushButtonText: {
        color: colors.white,
        fontSize: 13,
        fontWeight: "900",
    },

    disabledButton: {
        opacity: 0.6,
    },

    sectionHeader: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 13,
    },

    sectionTitle: {
        color: colors.text,
        fontSize: 18,
        fontWeight: "900",
    },

    sectionCount: {
        color: colors.muted,
        fontSize: 11,
        fontWeight: "700",
    },

    notificationCard: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 12,
        backgroundColor: colors.surface,
        borderRadius: 18,
        borderWidth: 1,
        borderColor: colors.border,
        padding: 15,
        marginBottom: 11,
    },

    unreadCard: {
        borderColor: colors.primary,
        backgroundColor: colors.surface,
    },

    pressedCard: {
        opacity: 0.85,
    },

    notificationIcon: {
        width: 42,
        height: 42,
        borderRadius: 14,
        backgroundColor: colors.background,
        alignItems: "center",
        justifyContent: "center",
    },

    unreadIcon: {
        backgroundColor: colors.surfaceSoft,
    },

    notificationContent: {
        flex: 1,
        gap: 7,
    },

    notificationHeader: {
        flexDirection: "row",
        alignItems: "flex-start",
        gap: 8,
    },

    notificationTitle: {
        flex: 1,
        color: colors.text,
        fontSize: 14,
        fontWeight: "900",
        lineHeight: 19,
    },

    unreadDot: {
        width: 8,
        height: 8,
        borderRadius: 4,
        backgroundColor: colors.primary,
        marginTop: 5,
    },

    notificationMessage: {
        color: colors.muted,
        fontSize: 12,
        lineHeight: 19,
    },

    notificationFooter: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        marginTop: 3,
    },

    dateRow: {
        flexDirection: "row",
        alignItems: "center",
        gap: 5,
    },

    dateText: {
        color: colors.muted,
        fontSize: 10,
        fontWeight: "700",
    },

    readLabel: {
        color: colors.muted,
        fontSize: 10,
        fontWeight: "800",
    },

    unreadLabel: {
        color: colors.primary,
    },

    emptyState: {
        flex: 1,
        minHeight: 300,
        alignItems: "center",
        justifyContent: "center",
        paddingHorizontal: 20,
    },

    emptyIcon: {
        width: 82,
        height: 82,
        borderRadius: 27,
        backgroundColor: colors.surfaceSoft,
        alignItems: "center",
        justifyContent: "center",
        marginBottom: 16,
    },

    emptyTitle: {
        color: colors.text,
        fontSize: 20,
        fontWeight: "900",
    },

    emptyText: {
        color: colors.muted,
        fontSize: 13,
        textAlign: "center",
        lineHeight: 20,
        marginTop: 7,
    },
});
