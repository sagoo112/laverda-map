import React, { useState, type ReactNode } from "react";
import {
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Text,
  TextInput,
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
        <KeyboardAvoidingView
          style={ui.screen}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <ScrollView
            keyboardShouldPersistTaps="handled"
            contentContainerStyle={[
              ui.content,
              {
                flexGrow: 1,
                justifyContent: "center",
                paddingTop: insets.top + space.xl,
                paddingBottom: insets.bottom + space.xl,
              },
            ]}
          >
            <Image
              source={require("../../../assets/laverda-logo.jpg")}
              style={{ width: 150, height: 90, marginBottom: space.xl }}
              resizeMode="contain"
              accessibilityLabel={t("Laverda logo")}
            />
            <Text accessibilityRole="header" style={ui.title}>
              {t("Welcome to Laverda")}
            </Text>
            <Text style={ui.body}>{t("Sign in with your club account.")}</Text>
            {auth.state === "checking" ? (
              <ActivityIndicator accessibilityLabel={t("Checking access")} color={colors.accent} />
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
                      maxLength={64}
                      value={username}
                      onChangeText={setUsername}
                      editable={!auth.busy}
                      style={inputStyle}
                    />
                    <Text style={ui.caption}>{t("Password")}</Text>
                    <TextInput
                      accessibilityLabel={t("Password")}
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
          </ScrollView>
        </KeyboardAvoidingView>
      )}
    </View>
  );
}
