import { Link } from "expo-router";
import { Text, View } from "react-native";
import Logo from "../assets/images/LoginLogo.svg";

export default function Index() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Edit app/index.tsx to edit this screen and use this.</Text>
      <Link href="/login">Login</Link>
       <Logo width={100} height={100} /> 
    </View>
  );
}
