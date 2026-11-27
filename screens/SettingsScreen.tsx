import { Ionicons } from "@expo/vector-icons";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useShopStore } from "../store/useShopStore";
import { colors } from "../theme/colors";
import { AppTheme, Locale } from "../types/shop";
import SeasonalThemeSettings from "../components/SeasonalThemeSettings";

const locales: {label: string, value: Locale, flag: string}[] = [
    { label: "English", value: "en", flag: "EN" },
    { label: "Українська", value: "uk", flag: "UA" },
    { label: "Deutsch", value: "de", flag: "DE" },
    { label: "Français", value: "fr", flag: "FR" },
]

export default function SettingsScreen() {

    const theme = useShopStore((state) => state.theme);
    const locale = useShopStore((state) => state.locale);

    const setTheme = useShopStore((state) => state.setTheme);
    const setLocale = useShopStore((state) => state.setLocale);
    const showToast = useShopStore((state) => state.showToast);

    const isDark = theme === "dark";

    const palette = {
        background: isDark ? "#111827" : colors.background,
        surface: isDark ? "#1F2937" : colors.surface,
        text: isDark ? "#F9FAFB" : colors.text,
        muted: isDark ? "#CBD5E1" : colors.muted,
        border: isDark ? "#374151" : colors.border,
        selected: isDark ? "#38265A" : colors.surfaceSoft,
    };

    function changeTheme(value: AppTheme) {
        if (value === theme) return;

        setTheme(value);
        showToast(
            `${value === "dark" ? "Dark" : "Light"} theme selected`,
            "info"
        );
    }

    function changeLocale(value: Locale) {
        if (value === locale) return;
        
        setLocale(value);
        showToast("Language preference saved", "info");
    }

    return(
        <SafeAreaView style={[styles.safeArea, { backgroundColor: palette.background }]} edges={["top"]}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.header}>
                    <View>
                        <Text style={[styles.eyebrow, { color: colors.primary }]}>
                            PERSONALIZE
                        </Text>
                        <Text style={[styles.title, { color: palette.text }]}>
                            Settings
                        </Text>
                        <Text style={[styles.description, { color: palette.muted }]}></Text><Text>
                            Make AliMarket feel like yours.
                        </Text>
                    </View>

                    <View
                        style={[
                            styles.headerIcon,
                            { backgroundColor: palette.selected },
                        ]}
                    >
                        <Ionicons 
                            name="settings-outline"
                            size={20}
                            color={colors.primary}
                        />
                    </View>
                </View>

                {/* Appearance */}
                <View style={styles.sectionHeader}>
                    <Text style={[styles.sectionTitle, { color: palette.text }]}>
                        Appearance
                    </Text>
                    <Text style={[styles.sectionHint, { color: palette.muted }]}>
                        Theme
                    </Text>
                </View>

                <View style={[styles.themeRow]}>
                    {(["light", "dark"] as AppTheme[]).map((item) => {
                        const selected = theme === item;
                        const darkOption = item === "dark";
                        
                        return (
                            <Pressable
                                key={item}
                                accessibilityRole="button"
                                accessibilityState={{ selected }}
                                onPress={() => changeTheme(item)}
                                style={[
                                    styles.themeOption,
                                    {
                                        backgroundColor: palette.surface,
                                        borderColor: selected ? colors.primary : palette.border,
                                    },
                                    selected && styles.themeOptionSelected,
                                ]}
                            >
                                <View
                                    style={[
                                        styles.themeIcon,
                                        {
                                            backgroundColor: darkOption ? "#29233B" : "#FFF0C2",
                                        }
                                    ]}
                                >
                                    <Ionicons 
                                        name={darkOption ? "moon" : "sunny"}
                                        size={22}
                                        color={darkOption ? "#C4B5FD" : "#D97706"}
                                    />
                                </View>

                                <View style={styles.themeTextContainer}>
                                    <Text style={[styles.themeName, { color: palette.text }]}>
                                        {darkOption ? "Dark mode" : "Light mode"}
                                    </Text>
                                    <Text style={[styles.themeDescription, { color: palette.muted }]}>
                                        {darkOption ? "Easy on the eyes" : "Bright and clean"}
                                    </Text>
                                </View>

                                <View
                                    style={[
                                        styles.radioOuter,
                                        { borderColor: selected ? colors.primary : palette.border },
                                    ]}
                                >
                                    {selected && <View style={styles.radioInner} />}
                                </View>
                            </Pressable>
                        );
                    })}
                </View>

                <View style={styles.sectionHeader}>
                    <Text style={[styles.sectionTitle, { color: palette.text }]}>
                        Seasonal theme
                    </Text>
                </View>

                <View
                    style={[
                        styles.card,
                        {
                            backgroundColor: palette.surface,
                            borderColor: palette.border,
                        },
                    ]}
                >
                    <View style={styles.cardHeading}>
                        <View
                            style={[
                                styles.cardIcon,
                                { backgroundColor: palette.selected },
                            ]}
                        >
                            <Ionicons 
                                name="color-palette-outline"
                                size={20}
                                color={colors.primary}
                            />
                        </View>

                        <View style={styles.cardHeadingText}>
                            <Text style={[styles.cardTitle, { color: palette.text }]}>
                                Special occasions
                            </Text>
                            <Text style={[styles.cardDescription, { color: palette.muted }]}>
                                Customize the seasonal appearance.
                            </Text>
                        </View>
                    </View>

                    <SeasonalThemeSettings />
                </View>

                <View style={styles.sectionHeader}>
                    <Text style={[styles.sectionTitle, { color: palette.text }]}>
                        Language
                    </Text>
                    <Text style={[styles.sectionHint, { color: palette.muted }]}>
                        {locales.find((item) => item.value === locale)?.label ?? "Select"}
                    </Text>
                </View>

                <View>
                    {locales.map((item, index) => {
                        const selected = locale === item.value;

                        return(
                            <Pressable
                                key={item.value}
                                accessibilityRole="button"
                                accessibilityState={{ selected }}
                                onPress={() => changeLocale(item.value)}
                                style={[
                                    styles.localeItem,
                                    index !== locales.length - 1 && {
                                        borderBottomWidth: StyleSheet.hairlineWidth,
                                        borderBottomColor: palette.border,
                                    },
                                ]}
                            >
                                <View
                                    style={[
                                        styles.localeBadge,
                                        { backgroundColor: selected ? palette.selected : palette.background },
                                    ]}
                                >
                                    <Text
                                        style={[
                                            styles.localeBadgeText,
                                            { color: selected ? colors.primary : palette.muted },
                                        ]}
                                    >
                                        {item.flag}
                                    </Text>
                                </View>

                                <Text style={[styles.localeText, { color: palette.text }]}>
                                    {item.label}
                                </Text>

                                {selected && (
                                    <Ionicons 
                                        name="checkmark-circle"
                                        size={22}
                                        color={colors.primary}
                                    />
                                )}
                            </Pressable>
                        )
                    })}
                </View>

                <View style={styles.footer}>
                    <Ionicons
                        name="shield-checkmark-outline"
                        size={20}
                        color={colors.muted}
                    />
                    <Text style={[styles.footerText, { color: palette.muted }]}>
                        Your preferences are stored locally.
                    </Text>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  content: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 36,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 28,
  },
  eyebrow: {
    fontSize: 10,
    fontWeight: "900",
    letterSpacing: 1.6,
    marginBottom: 6,
  },
  title: {
    fontSize: 30,
    fontWeight: "900",
    letterSpacing: -0.7,
  },
  description: {
    fontSize: 13,
    marginTop: 5,
  },
  headerIcon: {
    width: 54,
    height: 54,
    borderRadius: 18,
    alignItems: "center",
    justifyContent: "center",
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 24,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: "900",
  },
  sectionHint: {
    fontSize: 12,
    fontWeight: "600",
  },
  themeRow: {
    gap: 10,
  },
  themeOption: {
    minHeight: 82,
    flexDirection: "row",
    alignItems: "center",
    padding: 13,
    borderWidth: 1,
    borderRadius: 18,
    gap: 12,
  },
  themeOptionSelected: {
    borderWidth: 1.5,
  },
  themeIcon: {
    width: 46,
    height: 46,
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },
  themeTextContainer: {
    flex: 1,
  },
  themeName: {
    fontSize: 14,
    fontWeight: "800",
  },
  themeDescription: {
    fontSize: 11,
    marginTop: 4,
  },
  radioOuter: {
    width: 21,
    height: 21,
    borderWidth: 2,
    borderRadius: 11,
    alignItems: "center",
    justifyContent: "center",
  },
  radioInner: {
    width: 11,
    height: 11,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  card: {
    borderWidth: 1,
    borderRadius: 19,
    paddingHorizontal: 14,
    overflow: "hidden",
  },
  cardHeading: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 15,
  },
  cardIcon: {
    width: 43,
    height: 43,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  cardHeadingText: {
    flex: 1,
  },
  cardTitle: {
    fontSize: 13,
    fontWeight: "800",
  },
  cardDescription: {
    fontSize: 11,
    marginTop: 4,
  },
  localeItem: {
    minHeight: 59,
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  localeBadge: {
    width: 38,
    height: 34,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  localeBadgeText: {
    fontSize: 11,
    fontWeight: "900",
  },
  localeText: {
    flex: 1,
    fontSize: 14,
    fontWeight: "700",
  },
  footer: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 7,
    marginTop: 25,
  },
  footerText: {
    fontSize: 11,
  },
});