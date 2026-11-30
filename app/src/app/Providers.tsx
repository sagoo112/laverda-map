import { LanguageProvider } from "../shared/languageContext";
import React, { useEffect, useState, type ReactNode } from "react";
import { AppState } from "react-native";
import NetInfo from "@react-native-community/netinfo";
import {
  focusManager,
  onlineManager,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { SafeAreaProvider } from "react-native-safe-area-context";
import AuthGate from "../features/auth/AuthGate";
import { AuthProvider } from "../features/auth/AuthProvider";
import { PlacesProvider } from "../features/places/PlacesProvider";

export default function Providers({ children }: { children: ReactNode }) {
  const [client] = useState(() => new QueryClient());
  useEffect(() => {
    const appState = AppState.addEventListener("change", (state) =>
      focusManager.setFocused(state === "active"),
    );
    onlineManager.setEventListener((setOnline) =>
      NetInfo.addEventListener((state) => {
        setOnline(state.isConnected !== false && state.isInternetReachable !== false);
      }),
    );
    return () => {
      appState.remove();
      onlineManager.setEventListener(() => () => {});
    };
  }, []);
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <QueryClientProvider client={client}>
          <LanguageProvider>
            <AuthProvider>
              <AuthGate>
                <PlacesProvider>{children}</PlacesProvider>
              </AuthGate>
            </AuthProvider>
          </LanguageProvider>
        </QueryClientProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
