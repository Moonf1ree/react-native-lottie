import { View } from "react-native";
import Animation from "./Animation";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Animation></Animation>
    </View>
  );
}
