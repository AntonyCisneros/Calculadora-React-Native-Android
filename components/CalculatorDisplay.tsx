import React from "react";
import { StyleSheet, Text, View } from "react-native";

import { Colors } from "@/constants/theme";

type CalculatorDisplayProps = {
  value: string;
};

const CalculatorDisplay = ({ value }: CalculatorDisplayProps) => {
  return (
    <View style={styles.displayContainer}>
      <Text numberOfLines={1} adjustsFontSizeToFit style={styles.displayText}>
        {value}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  displayContainer: {
    minHeight: 140,
    alignItems: "flex-end",
    justifyContent: "flex-end",
    paddingBottom: 20,
  },
  displayText: {
    fontSize: 62,
    color: Colors.textPrimary,
    fontWeight: "300",
  },
});

export default CalculatorDisplay;
