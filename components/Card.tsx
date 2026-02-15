import { Button, Text, View } from "react-native";

type CardProps = {
  text: string;
  isHighlighted?: boolean;
  onToggle: () => void;
};

export function Card({ text, isHighlighted, onToggle }: CardProps) {
  return (
    <View
      style={{
        flexDirection: "row",
        justifyContent: "space-between",
        width: "100%",
        padding: 12,
        borderColor: isHighlighted ? "#00ff00" : "#ffffff",
        borderWidth: 4,
      }}
    >
      <Text>{text}</Text>
      <Button onPress={onToggle} title="Toggle" />
    </View>
  );
}
