import React from "react";
import { Platform } from "react-native";
import { fireEvent, render, screen } from "@testing-library/react-native";
import type { MapMarkerProps, MapViewProps } from "react-native-maps";
import bundledDirectory from "../src/data/places.json";
import { isMappable, normalizePlaces } from "../src/features/places/model";
import { parseEntries } from "../src/features/places/schema";

let mockFocused = true;
const mockFitToCoordinates = jest.fn();
jest.mock("@react-navigation/native", () => ({ useIsFocused: () => mockFocused }));
jest.mock("expo-constants", () => ({ expoConfig: { extra: { mapsAndroidConfigured: true } } }));
jest.mock("react-native-maps", () => {
  const React = require("react");
  const { View, Button } = require("react-native");
  return {
    __esModule: true,
    default: React.forwardRef(function NativeMap(props: MapViewProps, ref: React.Ref<unknown>) {
      React.useImperativeHandle(ref, () => ({ fitToCoordinates: mockFitToCoordinates }));
      return <View {...props} testID="native-map" />;
    }),
    Marker: function NativeMarker({ title, onPress }: MapMarkerProps) {
      return <Button title={title} accessibilityLabel={title} onPress={onPress} />;
    },
  };
});

test("Android rebuilds the visible markers and preserves the last region across navigation", async () => {
  jest.replaceProperty(Platform, "OS", "android");
  try {
    const { default: PlacesMap } = jest.requireActual<
      typeof import("../src/features/places/PlacesMap")
    >("../src/features/places/PlacesMap");
    const places = normalizePlaces(parseEntries(bundledDirectory)).filter(isMappable);
    const club = places.find(({ id }) => id === "www-laverdaclub-ch-82bbf1")!;
    const workshop = places.find(({ id }) => id === "laverda-werkstatt-peter-strasser-c84b94")!;
    const onSelect = jest.fn();
    const props = { fitRevision: 1, onSelect, onShowList: jest.fn() };
    const viewport = { latitude: 47, longitude: 8.5, latitudeDelta: 0.25, longitudeDelta: 0.5 };
    const layout = { nativeEvent: { layout: { width: 390, height: 620 } } };
    const view = await render(<PlacesMap {...props} visible places={[club, workshop]} />);
    expect(screen.getByRole("button", { name: club.name })).toBeTruthy();
    expect(screen.getByRole("button", { name: workshop.name })).toBeTruthy();
    await fireEvent(screen.getByTestId("native-map"), "mapReady");
    expect(mockFitToCoordinates).not.toHaveBeenCalled();
    await fireEvent(screen.getByTestId("native-map"), "layout", layout);
    expect(mockFitToCoordinates).toHaveBeenCalledTimes(1);
    await fireEvent(screen.getByTestId("native-map"), "regionChangeComplete", viewport);

    mockFocused = false;
    await view.rerender(<PlacesMap {...props} visible places={[workshop]} />);
    expect(screen.queryByTestId("native-map")).toBeNull();

    mockFocused = true;
    await view.rerender(<PlacesMap {...props} visible places={[workshop]} />);
    expect(screen.getByTestId("native-map").props.initialRegion).toEqual(viewport);
    expect(screen.queryByRole("button", { name: club.name })).toBeNull();
    await fireEvent.press(screen.getByRole("button", { name: workshop.name }), {
      stopPropagation: jest.fn(),
    });
    expect(onSelect).toHaveBeenCalledWith([workshop.id]);
    await fireEvent(screen.getByTestId("native-map"), "layout", layout);
    await fireEvent(screen.getByTestId("native-map"), "mapReady");
    expect(mockFitToCoordinates).toHaveBeenCalledTimes(1);

    await view.rerender(<PlacesMap {...props} visible={false} places={[workshop]} />);
    expect(screen.queryByTestId("native-map")).toBeNull();
    await view.rerender(<PlacesMap {...props} visible places={[workshop]} />);
    expect(screen.getByTestId("native-map").props.initialRegion).toEqual(viewport);
    await fireEvent(screen.getByTestId("native-map"), "mapReady");
    await fireEvent(screen.getByTestId("native-map"), "layout", layout);
    expect(mockFitToCoordinates).toHaveBeenCalledTimes(1);

    await view.rerender(<PlacesMap {...props} fitRevision={2} visible places={[workshop]} />);
    expect(mockFitToCoordinates).toHaveBeenCalledTimes(2);
    expect(mockFitToCoordinates).toHaveBeenLastCalledWith(
      [{ latitude: workshop.location.lat, longitude: workshop.location.lng }],
      expect.objectContaining({ animated: true }),
    );
  } finally {
    jest.restoreAllMocks();
  }
});
