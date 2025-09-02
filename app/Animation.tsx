import LottieView from "lottie-react-native";
import React from "react";

export default function Animation() {
  const lottieSource = require("../assets/images/typing.json");

  return (
    <LottieView
      source={lottieSource}
      autoPlay
      loop
      style={{ width: 200, height: 200 }}
    />
  );
}
