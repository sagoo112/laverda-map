import { useLanguage } from "../../shared/languageContext";
import React, { useState } from "react";
import { Alert, Image, Pressable, ScrollView, StyleSheet, Switch, Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { usePlaces } from "../places/PlacesProvider";
import PlacesStatus from "../places/PlacesStatus";
import { Button, Icon, TextAction } from "../../shared/ui";
import { colors, space, ui } from "../../shared/theme";
import { openWebsite } from "../../shared/links";
import { webUrl } from "../../shared/urls";
import { useAuth } from "../auth/AuthProvider";
import ProposalForm from "./ProposalForm";
import { contactConfigured, contactEmail } from "./proposal";
import { prepareEmail } from "./mail";

export default function ClubScreen() {
  const { t, language, ready, setLanguage, saveFailed } = useLanguage();
  const { signOut } = useAuth();
  const { places, source, sourceReady, setSource } = usePlaces();
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [proposalOpen, setProposalOpen] = useState(false);
  const privacyPolicyUrl = webUrl(process.env.EXPO_PUBLIC_PRIVACY_POLICY_URL?.trim());
  const insets = useSafeAreaInsets();
  const countries = new Set(
    places.map((place) => place.country).filter((country) => country !== "unknown"),
  ).size;
  return (
    <ScrollView
      keyboardShouldPersistTaps="handled"
      style={ui.screen}
      contentContainerStyle={[ui.content, { paddingTop: insets.top + space.md, gap: 0 }]}
    >
      <Text accessibilityRole="header" style={ui.title}>
        {t("Club")}
      </Text>
      <View style={styles.intro}>
        <Image
          source={require("../../../assets/laverda-logo.jpg")}
          style={styles.logo}
          resizeMode="contain"
          accessibilityLabel={t("Laverda logo")}
        />
        <Text style={ui.heading}>{t("For the love of Laverda.")}</Text>
        <Text style={ui.body}>
          {t("People, places and knowledge that keep our motorcycles on the road.")}
        </Text>
      </View>
      <View style={styles.stats}>
        <View style={{ flex: 1, gap: space.xs }}>
          <Text style={styles.number}>{places.length}</Text>
          <Text style={ui.caption}>{t("directory entries")}</Text>
        </View>
        <View style={styles.statDivider} />
        <View style={{ flex: 1, gap: space.xs }}>
          <Text style={styles.number}>{countries}</Text>
          <Text style={ui.caption}>{t("countries")}</Text>
        </View>
      </View>
      <Button
        title="Laverda Club Schweiz"
        icon="open-in-new"
        onPress={() => void openWebsite("https://www.laverdaclub.ch/", language)}
      />
      <View style={[ui.section, { marginTop: space.xl }]}>
        <Text style={ui.heading}>{t("Contact & suggestions")}</Text>
        <Text style={ui.body}>
          {t(
            "Know a workshop, club or collection? Help fellow riders find it. Share its website and accurate location with the club.",
          )}
        </Text>
        <Text selectable style={ui.caption}>
          {contactEmail}
          {!contactConfigured ? t(" · placeholder; recipient not configured yet") : ""}
        </Text>
        {!contactConfigured && (
          <Text style={ui.caption}>
            {t(
              "Email drafts open without a recipient until the club address is configured. Add the real recipient before sending.",
            )}
          </Text>
        )}
        <TextAction
          title={t("Contact the club")}
          icon="email-outline"
          onPress={() => {
            void prepareEmail(
              t("Laverda app enquiry"),
              t("Hello Laverda team,\n\n"),
              undefined,
              language,
            ).catch((failure) =>
              Alert.alert(
                t("Could not open email"),
                failure instanceof Error ? t(failure.message) : t("Please set up an email app."),
              ),
            );
          }}
        />
        {!proposalOpen && (
          <Button
            title={t("Suggest a new entry")}
            icon="plus"
            onPress={() => setProposalOpen(true)}
          />
        )}
        {proposalOpen && <ProposalForm onClose={() => setProposalOpen(false)} />}
      </View>
      <View style={ui.section}>
        <Text accessibilityRole="header" style={ui.heading}>
          {t("Settings")}
        </Text>
        <View style={{ gap: space.xs }}>
          <Text style={ui.body}>{t("Language")}</Text>
          <View style={[ui.row, { flexWrap: "wrap" }]}>
            <TextAction
              title="English"
              selected={language === "en"}
              disabled={!ready}
              onPress={() => setLanguage("en")}
            />
            <TextAction
              title="Deutsch"
              selected={language === "de"}
              disabled={!ready}
              onPress={() => setLanguage("de")}
            />
          </View>
          {saveFailed && (
            <Text accessibilityRole="alert" style={ui.caption}>
              {t("Could not save the language preference.")}
            </Text>
          )}
        </View>
        <View style={ui.row}>
          <View style={styles.sourceLabel}>
            <Text style={ui.body}>{t("Use online API")}</Text>
            <Text style={ui.caption}>
              {source === "api" ? t("Requires internet access") : t("Using local places.json")}
            </Text>
          </View>
          <Switch
            accessibilityLabel={t("Use online API")}
            disabled={!sourceReady}
            value={source === "api"}
            onValueChange={(online) => setSource(online ? "api" : "local")}
          />
        </View>
        <PlacesStatus />
        <Button title={t("Sign out")} secondary onPress={() => void signOut()} />
      </View>
      <View style={ui.section}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t("Offline & privacy")}
          accessibilityState={{ expanded: privacyOpen }}
          aria-expanded={privacyOpen}
          onPress={() => setPrivacyOpen(!privacyOpen)}
          style={styles.disclosure}
        >
          <Text style={[ui.heading, { flex: 1 }]}>{t("Offline & privacy")}</Text>
          <Icon name={privacyOpen ? "chevron-up" : "chevron-down"} color={colors.muted} />
        </Pressable>
        {privacyOpen && (
          <View style={{ gap: space.md }}>
            <Text style={ui.body}>
              {t(
                "The local directory is included in the app. Online results are kept in memory. Your bookmarks and data source preference are saved on this device.",
              )}
            </Text>
            <Text style={ui.body}>
              {t(
                "Location is optional. When you choose Near me, the app uses your position to sort places on your device. The app does not save your position or send it to the club API.",
              )}
            </Text>
            <Text style={ui.caption}>
              {t("Always confirm opening hours and visiting arrangements before travelling.")}
            </Text>
          </View>
        )}
        {privacyPolicyUrl?.startsWith("https://") && (
          <TextAction
            title={t("Privacy policy")}
            icon="open-in-new"
            onPress={() => void openWebsite(privacyPolicyUrl, language)}
          />
        )}
      </View>
    </ScrollView>
  );
}
const styles = StyleSheet.create({
  intro: { gap: space.md, paddingTop: space.xl },
  logo: { width: 136, height: 80, alignSelf: "flex-start", marginBottom: space.sm },
  stats: { flexDirection: "row", alignItems: "center", gap: space.xl, paddingVertical: space.xl },
  number: { fontSize: 26, lineHeight: 32, color: colors.ink, fontWeight: "600" },
  statDivider: { width: 1, height: 36, backgroundColor: colors.border },
  sourceLabel: { flex: 1 },
  disclosure: { minHeight: 44, flexDirection: "row", alignItems: "center", gap: space.md },
});
