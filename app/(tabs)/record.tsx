import { Ionicons } from "@expo/vector-icons";
import { Pressable, Text, View } from "react-native";

export default function RecordScreen() {
  return (
    <View className="flex-1 bg-black justify-center items-center">
      <Pressable className="bg-red-600 p-8 rounded-full mb-4">
        <Ionicons name="mic" size={32} color="white" />
      </Pressable>

      <Text className="text-white text-lg">Tap to record</Text>
    </View>
  );
}
