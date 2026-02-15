import { Text, View } from "react-native";

export function CountDisplay({ count }: { count: number }) {
  return (
    <View>
      <Text style={{ color: "green" }}>{count}</Text>
    </View>
  );
}
