import React from "react";
import { Text, StyleSheet, TextStyle, TextProps } from "react-native";

// Theme Colors
const colors = {
  text: "#111827", // blackish
  error: "#dc2626", // red
  gray: "#6b7280", // gray
};

// Styles FIRST
const styles = StyleSheet.create({
  bold: {
    fontSize: 16,
    fontWeight: "700",
    color: colors.text,
  },
  semiBold: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.text,
  },
  regular: {
    fontSize: 16,
    fontWeight: "400",
    color: colors.text,
  },
  light: {
    fontSize: 16,
    fontWeight: "300",
    color: colors.gray,
  },
});

// Base Props Type
interface TypographyProps extends TextProps {
  text: string;
  style?: TextStyle | TextStyle[];
  color?: string;
}

// Factory function to create text variants
const createTextComponent = (baseStyle: TextStyle) => {
  return ({ text, style, color, ...props }: TypographyProps) => (
    <Text {...props} style={[baseStyle, color ? { color } : {}, style]}>
      {text}
    </Text>
  );
};

// Variants
export const BoldText = createTextComponent(styles.bold);
export const SemiBoldText = createTextComponent(styles.semiBold);
export const RegularText = createTextComponent(styles.regular);
export const LightText = createTextComponent(styles.light);
export const ErrorText = createTextComponent({
  ...styles.regular,
  color: colors.error,
});
