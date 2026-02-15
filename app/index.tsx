import { Card } from "@/components/Card";
import { CountDisplay } from "@/components/CountDisplay";
import { useState } from "react";
import { Text, View } from "react-native";

const initialMembers = [
  {
    name: "Paul",
    isHighlighted: true,
  },
  {
    name: "Ralf",
    isHighlighted: false,
  },
  {
    name: "Sonja",
    isHighlighted: true,
  },
];

export default function Index() {
  const [familyMembers, setFamilyMembers] = useState(initialMembers);
  let count = 0;
  for (const member of familyMembers) {
    if (member.isHighlighted) {
      count++;
    }
  }

  function toggleHighlight(name: string) {
    setFamilyMembers(
      familyMembers.map((m) => {
        return m.name === name
          ? {
              ...m,
              isHighlighted: !m.isHighlighted,
            }
          : m;
      }),
    );
  }

  return (
    <View
      style={{
        padding: 12,
        gap: 6,
        flex: 1,
        justifyContent: "flex-start",
        alignItems: "center",
      }}
    >
      <Text>My first React Native App</Text>
      <CountDisplay count={count} />
      {familyMembers.map((member) => {
        return (
          <Card
            key={member.name}
            text={member.name}
            isHighlighted={member.isHighlighted}
            onToggle={() => {
              toggleHighlight(member.name);
            }}
          ></Card>
        );
      })}
    </View>
  );
}
