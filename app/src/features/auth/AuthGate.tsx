import React, { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ActivityIndicator,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  StyleSheet,
  ScrollView,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useAuth } from "./AuthProvider";
import { API_URL } from "../../shared/api";
import { useLanguage } from "../../shared/languageContext";
import { Button } from "../../shared/ui";
import { colors, space, ui } from "../../shared/theme";

const inputStyle = {
  borderWidth: 1,
  borderColor: colors.border,
  borderRadius: 12,
  padding: space.md,
  color: colors.ink,
  fontSize: 17,
};

export default function AuthGate({ children }: { children: ReactNode }) {
  const auth = useAuth();
  const { t } = useLanguage();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const passwordInput = useRef<TextInput>(null);
  const [keyboardVisible, setKeyboardVisible] = useState(() => Keyboard.isVisible());
  useEffect(() => {
    const show = Keyboard.addListener("keyboardDidShow", () => setKeyboardVisible(true));
    const hide = Keyboard.addListener("keyboardDidHide", () => setKeyboardVisible(false));
    return () => {
      show.remove();
      hide.remove();
    };
  }, []);
  const logoHeight = Math.min(width * (356 / 600), height * 0.32, 280);
  const submit = () => {
    if (auth.busy || !username.trim() || !password || !API_URL) return;
    const value = password;
    setPassword("");
    void auth.signIn(username.trim(), value);
  };
  return (
    <View style={{ flex: 1 }}>
      {auth.hasSession && (
        <View
          style={{ flex: 1, display: auth.state === "authenticated" ? "flex" : "none" }}
          importantForAccessibility={
            auth.state === "authenticated" ? "auto" : "no-hide-descendants"
          }
        >
          {children}
        </View>
      )}
      {auth.state !== "authenticated" && (
        <KeyboardAvoidingView style={ui.screen} behavior="padding">
          <ScrollView
            style={styles.scroll}
            contentContainerStyle={{ paddingBottom: insets.bottom + space.xl }}
            keyboardShouldPersistTaps="handled"
          >
            {!keyboardVisible && (
              <View style={[styles.logoBand, { paddingTop: insets.top }]}>
                <Image
                  source={require("../../../assets/laverda-logo.jpg")}
                  style={{ width: "100%", height: logoHeight }}
                  resizeMode="contain"
                  accessibilityLabel={t("Laverda logo")}
                />
              </View>
            )}
            <View
              style={[
                ui.content,
                styles.form,
                keyboardVisible && { paddingTop: insets.top + space.md },
              ]}
            >
              <Text accessibilityRole="header" style={ui.title}>
                {t("Welcome to Laverda")}
              </Text>
              <Text style={ui.body}>{t("Sign in with your club account.")}</Text>
              {auth.state === "checking" ? (
                <ActivityIndicator
                  accessibilityLabel={t("Checking access")}
                  color={colors.accent}
                />
              ) : (
                <View style={{ gap: space.md }}>
                  {auth.error && (
                    <Text accessibilityRole="alert" style={ui.body}>
                      {t(auth.error)}
                    </Text>
                  )}
                  {auth.state === "locked" ? (
                    <>
                      <Button title={t("Verify access")} onPress={auth.retry} />
                      <Button secondary title={t("Sign out")} onPress={() => void auth.signOut()} />
                    </>
                  ) : (
                    <>
                      {!API_URL && (
                        <Text style={ui.caption}>
                          {t("An API address must be configured before signing in.")}
                        </Text>
                      )}
                      <Text style={ui.caption}>{t("Username")}</Text>
                      <TextInput
                        accessibilityLabel={t("Username")}
                        autoCapitalize="none"
                        autoCorrect={false}
                        autoComplete="username"
                        textContentType="username"
                        returnKeyType="next"
                        submitBehavior="submit"
                        onSubmitEditing={() => passwordInput.current?.focus()}
                        maxLength={64}
                        value={username}
                        onChangeText={setUsername}
                        editable={!auth.busy}
                        style={inputStyle}
                      />
                      <Text style={ui.caption}>{t("Password")}</Text>
                      <TextInput
                        accessibilityLabel={t("Password")}
                        ref={passwordInput}
                        secureTextEntry
                        autoCapitalize="none"
                        autoCorrect={false}
                        autoComplete="current-password"
                        textContentType="password"
                        value={password}
                        onChangeText={setPassword}
                        editable={!auth.busy}
                        onSubmitEditing={submit}
                        returnKeyType="go"
                        style={inputStyle}
                      />
                      <Button
                        title={t(auth.busy ? "Signing in…" : "Sign in")}
                        disabled={!API_URL || !username.trim() || !password || auth.busy}
                        onPress={submit}
                      />
                      <Text style={ui.caption}>
                        {t("Access is checked by the server. An internet connection is required.")}
                      </Text>
                    </>
                  )}
                </View>
              )}
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  scroll: { flex: 1 },
  logoBand: {
    alignItems: "center",
    backgroundColor: colors.surface,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.border,
  },
  form: { maxWidth: 520, paddingTop: space.xl },
});
