import React from "react";
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  GestureResponderEvent,
  ViewStyle,
} from "react-native";

type ButtonProps = {
  title: string;
  onPress?: (event: GestureResponderEvent) => void;
  style?: ViewStyle;
  disabled?: boolean;
  variant?: "primary" | "outline" | "disabled";
};

const AppButton: React.FC<ButtonProps> = ({
  title,
  onPress,
  style,
  disabled,
  variant = "primary",
}) => {
  const getButtonStyle = () => {
    switch (variant) {
      case "outline":
        return [styles.baseButton, styles.outlineButton, style];
      case "disabled":
        return [styles.baseButton, styles.disabledButton, style];
      default:
        return [styles.baseButton, styles.primaryButton, style];
    }
  };

  const getTextStyle = () => {
    switch (variant) {
      case "outline":
        return [styles.baseText, styles.outlineText];
      case "disabled":
        return [styles.baseText, styles.disabledText];
      default:
        return [styles.baseText, styles.primaryText];
    }
  };

  return (
    <TouchableOpacity
      style={getButtonStyle()}
      onPress={onPress}
      activeOpacity={0.8}
      disabled={disabled || variant === "disabled"}
    >
      <Text style={getTextStyle()}>{title}</Text>
    </TouchableOpacity>
  );
};

export default AppButton;

const styles = StyleSheet.create({
  baseButton: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
    marginVertical: 6,
  },
  baseText: {
    fontSize: 16,
    fontWeight: "600",
  },

  // Primary Button
  primaryButton: {
    backgroundColor: "#2563eb", // blue
  },
  primaryText: {
    color: "#fff",
  },

  // Outline Button
  outlineButton: {
    borderWidth: 2,
    borderColor: "#2563eb",
    backgroundColor: "transparent",
  },
  outlineText: {
    color: "#2563eb",
  },

  // Disabled Button
  disabledButton: {
    backgroundColor: "#d1d5db", // gray-300
  },
  disabledText: {
    color: "#9ca3af", // gray-400
  },
});
