import { Card } from "@/components/Card";
import { Button, Text, View } from "react-native";

export default function Index() {
  const handleButtonPress = () => {
    console.log("Hallo");
  };

  return (
    <View
      style={{
        padding: 12,
        flex: 1,
        justifyContent: "flex-start",
        alignItems: "center",
      }}
    >
      <Text>My first React Native App</Text>
      <Button title="Hallo" onPress={handleButtonPress} />
      <Card text="Paul" isHighlighted={true}></Card>
      <Card text="Ralf"></Card>
      <Card text="Sonja" isHighlighted={true}></Card>
    </View>
  );
}
