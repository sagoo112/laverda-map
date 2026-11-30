import { translate, type Language } from "./language";
import { Alert, Linking } from "react-native";
import * as WebBrowser from "expo-web-browser";
import { webUrl } from "./urls";

export async function openWebsite(value?: string | null, language: Language = "en") {
  const url = webUrl(value);
  if (!url) {
    Alert.alert(
      translate(language, "Website unavailable"),
      translate(language, "No valid website address is available."),
    );
    return;
  }
  try {
    await WebBrowser.openBrowserAsync(url);
  } catch {
    Alert.alert(
      translate(language, "Could not open website"),
      translate(language, "Please check your connection and try again."),
    );
  }
}
export async function openNavigation(value: string, language: Language = "en") {
  const url = webUrl(value);
  if (!url) return;
  try {
    await Linking.openURL(url);
  } catch {
    Alert.alert(
      translate(language, "Could not open directions"),
      translate(language, "Please check that a maps app or browser is available."),
    );
  }
}
