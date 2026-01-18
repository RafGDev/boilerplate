import { createTamagui } from "tamagui";
import { defaultConfig } from "@tamagui/config/v4";

const boilerplateGreen = "#10B981";

export const config = createTamagui({
  ...defaultConfig,
  themes: {
    ...defaultConfig.themes,
    boilerplate: {
      background: boilerplateGreen,
      backgroundHover: "#059669",
      backgroundPress: "#047857",
      backgroundFocus: "#059669",
      color: "#FFFFFF",
      colorHover: "#FFFFFF",
      colorPress: "#EEEEEE",
      colorFocus: "#FFFFFF",
      borderColor: boilerplateGreen,
      borderColorHover: "#059669",
      borderColorPress: "#047857",
      borderColorFocus: "#059669",
    },
  },
});

export type Conf = typeof config;

declare module "tamagui" {
  interface TamaguiCustomConfig extends Conf {}
}
