import { FlowerLoader } from "@/components/customLoader";
import { Image } from "expo-image";
import { router } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
export default function Index() {
  useEffect(() => {
    const timer = setTimeout(() => {
      router.replace("/input");
    }, 3000);
    return () => clearTimeout(timer);
  }, []);
  return (
    <View style={styles.container}>
      <Image
        source={require("@/assets/images/car_logo.png")}
        style={styles.imglogo}
      />
      <Text style={[styles.appname, { fontSize: 30 }]}>Smart Auto Loan</Text>
      <Text
        style={[
          styles.appname,
          { fontSize: 16, marginBottom: 18, color: "#ccc" },
        ]}
      >
        การวางแผนสินเชื่อรถยนต์อัจฉริยะ
      </Text>

      <FlowerLoader size={40} color="#fff" />
    </View>
  );
}

const SIZE = 100;

const styles = StyleSheet.create({
  appname: {
    color: "white",
    marginTop: 10,
    fontFamily: "Kanit_700Bold",
  },
  container: {
    flex: 1,
    backgroundColor: "#0a0451",
    alignItems: "center",
    justifyContent: "center",
  },

  imglogo: {
    width: SIZE * 1.5,
    height: SIZE * 1.5,
  },
});
