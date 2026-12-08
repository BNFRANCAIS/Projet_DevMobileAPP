import { Tabs } from "expo-router";
import { Text } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#007AFF",
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="Accueil"
        options={{
          title: "Accueil",
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>🎬</Text>,
        }}
      />
      <Tabs.Screen
        name="PageAlla"
        options={{
          title: "Page de alla",
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>🫪</Text>,
        }}
      />
      <Tabs.Screen
        name="Jeu"
        options={{
          title: "Jeu",
          tabBarIcon: () => <Text style={{ fontSize: 20 }}>🍿</Text>,
        }}
      />
      
    </Tabs>
  );
}
