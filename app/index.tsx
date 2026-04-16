import CalculatorButton from "@/components/CalculatorButton";
import CalculatorDisplay from "@/components/CalculatorDisplay";
import { Colors } from "@/constants/theme";
import * as Haptics from "expo-haptics";
import React, { useMemo, useState } from "react";
import { Platform, StyleSheet, Vibration, View } from "react-native";

type HapticType = "number" | "operator" | "result" | "error" | "utility";

const CalculatorApp = () => {
  const [display, setDisplay] = useState<string>("0");

  const buttons = useMemo(
    () => [
      ["C", "+/-", "⌫", "÷"],
      ["7", "8", "9", "×"],
      ["4", "5", "6", "-"],
      ["1", "2", "3", "+"],
      ["0", ".", "="],
    ],
    [],
  );

  const isOperator = (value: string): boolean => {
    return ["+", "-", "×", "÷"].includes(value);
  };

  const toEvalExpression = (value: string): string => {
    return value.replace(/×/g, "*").replace(/÷/g, "/");
  };

  const formatResult = (value: number): string => {
    if (Number.isInteger(value)) {
      return value.toString();
    }

    return parseFloat(value.toFixed(10)).toString();
  };

  const triggerHaptic = async (type: HapticType): Promise<void> => {
    try {
      if (type === "error") {
        await Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
        return;
      }

      if (type === "result") {
        await Haptics.notificationAsync(
          Haptics.NotificationFeedbackType.Success,
        );
        return;
      }

      if (Platform.OS === "android") {
        if (type === "operator") {
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          return;
        }

        if (type === "utility") {
          await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
          return;
        }

        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        return;
      }

      if (type === "operator") {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        return;
      }

      if (type === "utility") {
        await Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
        return;
      }

      await Haptics.selectionAsync();
    } catch {
      if (Platform.OS !== "web") {
        Vibration.vibrate(type === "error" ? 60 : 20);
      }
    }
  };

  const handlePress = async (value: string): Promise<void> => {
    if (value === "C" || value === "⌫" || value === "+/-") {
      await triggerHaptic("utility");
    } else if (value === "=") {
      await triggerHaptic("operator");
    } else if (isOperator(value)) {
      await triggerHaptic("operator");
    } else {
      await triggerHaptic("number");
    }

    if (value === "C") {
      setDisplay("0");
      return;
    }

    if (value === "⌫") {
      setDisplay((previous) => {
        if (previous === "Error" || previous.length === 1) {
          return "0";
        }

        return previous.slice(0, -1);
      });
      return;
    }

    if (value === "+/-") {
      setDisplay((previous) => {
        const current = previous === "Error" ? "0" : previous;

        if (current === "0") {
          return current;
        }

        const match = current.match(/(-?\d*\.?\d+)$/);
        if (!match || match.index === undefined) {
          return current;
        }

        const start = match.index;
        const selectedNumber = match[0];
        const previousChar = start > 0 ? current[start - 1] : "";

        if (selectedNumber.startsWith("-")) {
          return `${current.slice(0, start)}${selectedNumber.slice(1)}`;
        }

        if (["+", "-", "×", "÷"].includes(previousChar)) {
          return `${current.slice(0, start)}-${selectedNumber}`;
        }

        return `${current.slice(0, start)}-${selectedNumber}`;
      });
      return;
    }

    if (value === "=") {
      try {
        const expression = toEvalExpression(display);

        if (/[*\/+\-]$/.test(expression)) {
          throw new Error("Expresión incompleta");
        }

        const rawResult: unknown = eval(expression);

        if (typeof rawResult !== "number" || !Number.isFinite(rawResult)) {
          throw new Error("Resultado inválido");
        }

        setDisplay(formatResult(rawResult));
        await triggerHaptic("result");
      } catch {
        setDisplay("Error");
        await triggerHaptic("error");
      }

      return;
    }

    setDisplay((previous) => {
      const current = previous === "Error" ? "0" : previous;

      if (isOperator(value)) {
        if (current === "0" && value !== "-") {
          return current;
        }

        if (isOperator(current.slice(-1))) {
          return `${current.slice(0, -1)}${value}`;
        }

        return `${current}${value}`;
      }

      if (value === ".") {
        const lastChunk = current.split(/[+\-×÷]/).pop() ?? "";
        if (lastChunk.includes(".")) {
          return current;
        }

        return `${current}.`;
      }

      if (current === "0") {
        return value;
      }

      return `${current}${value}`;
    });
  };

  return (
    <View style={styles.container}>
      <CalculatorDisplay value={display} />

      <View style={styles.keypadContainer}>
        {buttons.map((row, rowIndex) => (
          <View key={`row-${rowIndex}`} style={styles.row}>
            {row.map((button) => {
              const isEquals = button === "=";
              const isClear = button === "C";
              const isBackspace = button === "⌫";
              const isToggleSign = button === "+/-";
              const isZero = button === "0";
              const operatorButton = isOperator(button);

              return (
                <CalculatorButton
                  key={button}
                  label={button}
                  onPress={(label) => {
                    void handlePress(label);
                  }}
                  isZero={isZero}
                  isOperator={operatorButton || isEquals}
                  isSecondary={isClear || isBackspace || isToggleSign}
                />
              );
            })}
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 16,
    paddingBottom: 20,
    justifyContent: "flex-end",
  },
  keypadContainer: {
    gap: 10,
  },
  row: {
    flexDirection: "row",
    gap: 10,
  },
});

export default CalculatorApp;
