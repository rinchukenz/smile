import { Link } from "expo-router";
import React from "react";
import {
  Image,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import dots from "../../assets/images/login-dots.png";
import illustration from "../../assets/images/login-illustration.png";
// import LoginIcon from "../../assets/icons/loginsvg.svg";
// import TestIcon from "../../assets/icons/test.svg";

export default function Login() {
  return (
    <SafeAreaView
      style={{ flex: 1, justifyContent: "center", alignItems: "center" }}
    >
      {/* <Image source={logo} style={{ width: 228, height: 68 }} /> */}
      {/* <TestIcon width={32} height={32} /> */}
      <Image source={illustration} style={{ width: 399, height: 202 }} />
      <View>
        <Text style={{ fontSize: 24, marginBottom: 12 }}>
          Simplify your dental practice with smart scheduling and patient
          management.
        </Text>
        <Text style={{ fontSize: 24, marginBottom: 12 }}>
          Streamline appointments, manage patient records, and grow your
          practice with our comprehensive solution.
        </Text>
      </View>
      <Image source={dots} style={{ width: 50, height: 10 }} />

      <View>
        <Text>Email or Phone Number</Text>
        <TextInput
          style={styles.input}
          placeholder="Enter your email id or phone number"
        />
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Continue</Text>
        </TouchableOpacity>
      </View>

      <Link href="/register">
        <Text style={{ color: "#2563eb" }}>Not a Member? Click here</Text>
      </Link>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  input: {
    width: "100%",
    height: 50,
    borderColor: "gray",
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 20,
  },
  button: {
    backgroundColor: "#107483",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttonText: {
    color: "#ffffffff",
  },
});
