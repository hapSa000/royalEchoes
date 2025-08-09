// hooks/useAppText.ts
import { useSelector } from "react-redux";
import { TEXT_CONSTANTS } from "../constants/textConstants";
import { RootState } from "../redux";

export function useAppText() {
  const currentLanguage = useSelector(
    (state: RootState) => state.language.currentLanguage
  );

  return (path: string) => {
    const keys = path.split(".");
    let value: any = TEXT_CONSTANTS;

    for (const key of keys) {
      if (value[key]) {
        value = value[key];
      } else {
        console.warn(`Missing translation for: ${path}`);
        return path;
      }
    }

    return value[currentLanguage];
  };
}
