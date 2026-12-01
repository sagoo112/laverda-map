import { useLanguage } from "../../shared/languageContext";
import React from "react";
import { Text, View } from "react-native";
import { ui } from "../../shared/theme";
import type { PlacesMapProps } from "./PlacesMap";
import { Button } from "../../shared/ui";

export const MAP_AVAILABLE = false;
export default function PlacesMap({ visible, onShowList }: PlacesMapProps) {
  const { t } = useLanguage();
  if (!visible) return null;
  return (
    <View style={ui.content}>
      <Text style={ui.heading}>{t("Explore the directory")}</Text>
      <Text style={ui.body}>
        {t(
          "Choose List to browse places here. The interactive map is available in the Android and iOS app.",
        )}
      </Text>
      <Button title={t("Browse places")} onPress={onShowList} secondary />
    </View>
  );
}
