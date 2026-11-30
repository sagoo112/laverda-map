import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { translate, type Language, type Translate } from "./language";

export const languageKey = "laverda:language:v1";
type LanguageSettings = {
  language: Language;
  t: Translate;
  ready: boolean;
  saveFailed: boolean;
  setLanguage: (language: Language) => void;
};

const LanguageContext = createContext<LanguageSettings>({
  language: "en",
  t: (message, values) => translate("en", message, values),
  ready: true,
  saveFailed: false,
  setLanguage: () => {},
});

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, updateLanguage] = useState<Language>("en");
  const [ready, setReady] = useState(false);
  const [saveFailed, setSaveFailed] = useState(false);
  const writes = useRef(Promise.resolve());

  useEffect(() => {
    let active = true;
    void AsyncStorage.getItem(languageKey)
      .then((stored) => {
        if (active && stored === "de") updateLanguage("de");
      })
      .catch(() => {})
      .finally(() => {
        if (active) setReady(true);
      });
    return () => {
      active = false;
    };
  }, []);

  const t = useMemo<Translate>(
    () => (message, values, fallback) => translate(language, message, values, fallback),
    [language],
  );
  const setLanguage = (next: Language) => {
    if (!ready) return;
    updateLanguage(next);
    writes.current = writes.current
      .then(() => AsyncStorage.setItem(languageKey, next))
      .then(
        () => setSaveFailed(false),
        () => setSaveFailed(true),
      );
  };
  return (
    <LanguageContext.Provider value={{ language, t, ready, saveFailed, setLanguage }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
