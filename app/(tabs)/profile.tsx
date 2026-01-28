import { Pressable, Text, View } from "react-native";

export default function ProfileScreen() {
  return (
    <View className="flex-1 bg-black px-6 pt-10">
      <Text className="text-white text-xl font-bold mb-4">Account</Text>

      <Text className="text-zinc-400 mb-6">ankit@example.com</Text>

      <Pressable className="bg-zinc-900 py-3 rounded-lg">
        <Text className="text-white text-center">Logout</Text>
      </Pressable>
    </View>
  );
}
