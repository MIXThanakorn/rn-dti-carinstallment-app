import { router } from "expo-router";
import { useState } from "react";
import {
  Alert,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
export default function Input() {
  const [carvalue, setCarValue] = useState("");
  const [interest, setInterest] = useState("");
  const downpaymentOptions = ["5%", "10%", "15%", "20%", "25%", "30%", "35%"];
  const monthOptions = ["24", "36", "48", "60", "72", "84"];
  const [selectedDownpaymentOption, setSelectedDownpaymentOption] = useState<
    string | null
  >(null);
  const [selectedMonthOption, setSelectedMonthOption] = useState<string | null>(
    null,
  );
  const handleCalculate = () => {
    // Validation
    if (
      !carvalue ||
      !interest ||
      !selectedDownpaymentOption ||
      !selectedMonthOption
    ) {
      Alert.alert("กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    const carValue = parseFloat(carvalue);
    const interestRate = parseFloat(interest) / 100;
    const downpayment = parseFloat(selectedDownpaymentOption.replace("%", ""));
    const months = parseInt(selectedMonthOption);

    let carDownPayment = carValue * (downpayment / 100);

    let carFinanced = carValue - carDownPayment;

    let totalInterest = carFinanced * interestRate * (months / 12);

    let monthlyPayment = (carFinanced + totalInterest) / months;

    router.push({
      pathname: "/result",
      params: {
        carDownPayment: carDownPayment.toFixed(2),
        carvalue: Number(carValue.toFixed(2)),
        totalInterest: totalInterest.toFixed(2),
        monthlyPayment: monthlyPayment.toFixed(2),
      },
    });
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
    >
      <ScrollView showsVerticalScrollIndicator={false} style={styles.container}>
        <ImageBackground
          source={require("@/assets/images/car.png")}
          style={[styles.car]}
        ></ImageBackground>
        <View style={styles.content}>
          <Text style={styles.textHeader}>คำนวนค่างวดรถ</Text>
          <Text style={styles.labelInput}>ราคารถ (บาท)</Text>
          <TextInput
            placeholder="เช่น 500000"
            keyboardType="numeric"
            value={carvalue}
            onChangeText={setCarValue}
            style={[styles.textInput]}
          />
          <Text style={styles.labelInput}>เงินดาวน์ (%)</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {downpaymentOptions.map((item) => {
              const isSelected = selectedDownpaymentOption === item;
              return (
                <TouchableOpacity
                  key={item}
                  onPress={() => setSelectedDownpaymentOption(item)}
                  style={[
                    styles.optionButton,
                    isSelected && styles.optionButtonActive,
                    { marginRight: 10 },
                  ]}
                >
                  <Text
                    style={[
                      styles.optionButtonText,
                      isSelected && styles.optionButtonTextActive,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>

          <Text style={[styles.labelInput, { marginTop: 10 }]}>
            ระยะเวลาผ่อน (เดือน)
          </Text>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
            {monthOptions.map((item) => {
              const isSelected = selectedMonthOption === item;
              return (
                <TouchableOpacity
                  key={item}
                  onPress={() => setSelectedMonthOption(item)}
                  style={[
                    styles.optionButton,
                    isSelected && styles.optionButtonActive,
                  ]}
                >
                  <Text
                    style={[
                      styles.optionButtonText,
                      isSelected && styles.optionButtonTextActive,
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={[styles.labelInput, { marginTop: 20 }]}>
            ดอกเบี้ย (% ต่อปี)
          </Text>
          <TextInput
            placeholder="เช่น 2.5"
            keyboardType="numeric"
            value={interest}
            onChangeText={setInterest}
            style={[styles.textInput]}
          />
          <TouchableOpacity
            style={styles.calculateButton}
            onPress={handleCalculate}
          >
            <Text style={styles.calculateButtonText}>คำนวณค่างวด</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  labelInput: {
    fontFamily: "Kanit_400Bold",
    fontSize: 18,
    marginBottom: 10,
    color: "#333",
  },
  textInput: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 5,
    padding: 10,
    marginBottom: 20,
    fontSize: 16,
    backgroundColor: "#efefef",
    fontFamily: "Kanit_400Regular",
  },
  car: {
    height: 200,
    width: 400,
    resizeMode: "cover",
    paddingHorizontal: 20,
    paddingBottom: 24,
  },
  content: {
    marginTop: -24,
    padding: 20,
    backgroundColor: "#fff",
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    minHeight: 400,
    shadowColor: "#000",
  },
  textHeader: {
    fontFamily: "Kanit_700Bold",
    fontSize: 24,
    color: "#333",
    marginBottom: 20,
  },
  calculateButton: {
    backgroundColor: "#6200ff",
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    marginBottom: 20,
    width: "100%",
    height: 60,
  },
  calculateButtonText: {
    color: "#fff",
    fontSize: 24,
    fontFamily: "Kanit_700Bold",
  },
  optionButton: {
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderRadius: 20,
    width: 70,
    height: 40,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#efefef",
    borderWidth: 1,
    borderColor: "#000000",
  },
  optionButtonText: {
    color: "#000000",
    fontSize: 16,
    fontFamily: "Kanit_400Regular",
  },
  optionButtonActive: {
    backgroundColor: "#000",
  },
  optionButtonTextActive: {
    color: "#fff",
  },
});
