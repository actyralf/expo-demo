import { Text, View } from "react-native";

type CardProps = {
  text: string;
  isHighlighted?: boolean;
};

export function Card({ text, isHighlighted }: CardProps) {
  return (
    <View
      style={{
        padding: 12,
        borderColor: isHighlighted ? "#00ff00" : "#ffffff",
        borderWidth: 4,
      }}
    >
      <Text>{text}</Text>
    </View>
  );
}
