import React from "react";
import { Pressable, StyleSheet, Text } from "react-native";

import { Colors } from "@/constants/theme";

type CalculatorButtonProps = {
  label: string;
  onPress: (label: string) => void;
  isZero?: boolean;
  isOperator?: boolean;
  isSecondary?: boolean;
  isPressed?: boolean;
};

const CalculatorButton = ({
  label,
  onPress,
  isZero = false,
  isOperator = false,
  isSecondary = false,
  isPressed = false,
}: CalculatorButtonProps) => {
  return (
    <Pressable
      onPress={() => {
        onPress(label);
      }}
      style={({ pressed }) => [
        styles.button,
        isZero && styles.buttonZero,
        isOperator && styles.buttonOperator,
        isSecondary && styles.buttonSecondary,
        (pressed || isPressed) && styles.buttonPressed,
      ]}
    >
      <Text
        style={[
          styles.buttonText,
          isOperator && styles.buttonTextOperator,
          isSecondary && styles.buttonTextSecondary,
        ]}
      >
        {label}
      </Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    flex: 1,
    height: 74,
    borderRadius: 37,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: Colors.darkGray,
  },
  buttonZero: {
    flex: 2,
    alignItems: "flex-start",
    paddingLeft: 30,
  },
  buttonOperator: {
    backgroundColor: Colors.orange,
  },
  buttonSecondary: {
    backgroundColor: Colors.lightGray,
  },
  buttonPressed: {
    opacity: 0.72,
  },
  buttonText: {
    fontSize: 30,
    color: Colors.textPrimary,
    fontWeight: "500",
  },
  buttonTextOperator: {
    color: Colors.textPrimary,
  },
  buttonTextSecondary: {
    color: Colors.background,
  },
});

export default CalculatorButton;
