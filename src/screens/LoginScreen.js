// src/screens/LoginScreen.js
import React, { use, useState } from 'react';
import { StatusBar } from 'react-native';
import { StyleSheet, Text, View, SafeAreaView, TextInput, TouchableOpacity, KeyboardAvoidingView, ScrollView, Alert, Platform } from 'react-native';
import FontAwesome from 'react-native-vector-icons/FontAwesome';
import Fontisto from 'react-native-vector-icons/Fontisto';
import AntDesign from 'react-native-vector-icons/AntDesign';
import { useNavigation } from '@react-navigation/native';
import { db } from '../../firebaseConfig';
import { collection, query, where, getDocs } from "firebase/firestore";

const LoginScreen = () => {
  const navigation = useNavigation();
  const [empNo, setEmpNo] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (empNo.trim() === "" || password.trim() === "") {
      Alert.alert("Login Error", "Please enter Employee Number and Password");
      return;
    }
    
    try {
      const usersRef = collection(db, "Users");
      const q = query(usersRef, where("empNo", "==", empNo), where("password", "==", password));
      const querySnapshot = await getDocs(q);
      
      if (!querySnapshot.empty) {
        const userData = querySnapshot.docs[0].data();
        
        if (userData.role === 'Supervisor') {
          navigation.navigate("SupervisorDashboard", { userData });   //pass userData to SupervisorDashboard
          console.log("Navigated from LoginScreen to SupervisorDashboard using Navigation.navigate :", userData.firstName,);
        } else {
          navigation.navigate("GuardDashboard", { userData });
          // console.log(userData.role);
          console.log("{0} navigated from LoginScreen to GuardDashboard using Navigation.navigate :", userData.firstName,);
        }
        //console.log("userData @Login:",userData);
      } else {
        Alert.alert("Login Failed", "Incorrect Employee Number or Password");
      }
    } catch (error) {
      console.error("Error logging in: ", error);
      Alert.alert("Login Error", "An error occurred during login. Please try again.");
    }
  };

  const handleRegister = () => {
    navigation.navigate("Signup");
  };

  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        // behavior={Platform.OS === "ios" ? "padding" : "height"} 
        behavior={Platform.OS === "ios" ? "padding" : undefined} 
        style={{ flex: 1 }}
        keyboardVerticalOffset={Platform.OS === "ios" ? 60 : 0}
      >
    <StatusBar barStyle="dark-content" backgroundColor="#f0f0f0" />
        <ScrollView 
        contentContainerStyle={styles.scrollView} 
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
        >
          <View style={styles.container}>
            <Text style={styles.pageLabel}>Login</Text>
          </View>
          <View style={styles.labelContainer}>
            <Text style={styles.loginText}>Please login to use more features</Text>
          </View>
          <View style={styles.inputContainer}>
            <Fontisto name='person' size={26} color={"#9a9a9a"} style={styles.loginUserIcon} />
            <TextInput
              style={styles.inputText}
              placeholder='Emp No.'
              placeholderTextColor={"#c2c2c2"}
              value={empNo}
              onChangeText={setEmpNo}
            />
          </View>
          <View style={styles.inputContainer}>
            <Fontisto name='locked' size={26} color={"#9a9a9a"} style={styles.loginUserIcon} />
            <TextInput
              style={styles.inputText}
              placeholder='Password'
              placeholderTextColor={"#c2c2c2"}
              secureTextEntry={!showPassword}
              value={password}
              onChangeText={setPassword}
            />
            <TouchableOpacity onPress={handleTogglePasswordVisibility}>
              <FontAwesome 
                name={showPassword ? 'eye-slash' : 'eye'} size={18} color={"tomato"} style={styles.passwordIcon} />
            </TouchableOpacity>
          </View>
          <View style={styles.loginPromptContainer}>
            <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
              <Text style={styles.loginBtnText}>LOGIN</Text>
              <AntDesign name='arrowright' style={styles.loginArrowIcon} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity style={styles.forgetPasswordTextContainer}>
            <Text style={styles.forgetPasswordText}>Forgot Password?</Text>
          </TouchableOpacity>
          <View style={styles.signupPromptContainer}>
            <Text style={styles.toSignupText}>Don't have an account?</Text>
            <TouchableOpacity onPress={handleRegister}>
              <Text style={styles.highlightText}> Sign up</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.footerText}>Penguin Security Services</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
export default LoginScreen;

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#f0f0f0', },
  scrollView: { flexGrow: 1, justifyContent: 'center', paddingHorizontal: 20, paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0, }, // Add this line paddingBottom: 20, // Add some bottom padding },
  container: { alignItems: 'center', marginBottom: 30, marginTop: 20, },
  pageLabel: { fontSize: 36, color: 'tomato', fontWeight: '700', },
  labelContainer: { marginBottom: 20, },
  loginText: { fontSize: 16, color: '#666', textAlign: 'center', },
  inputContainer: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#fff', borderRadius: 30, paddingHorizontal: 15, paddingVertical: 6, marginBottom: 15, elevation: 5, shadowColor: '#000', shadowColor: '#000', shadowOpacity: 1, shadowRadius: 5, },
  loginUserIcon: { marginRight: 10, },
  inputText: { flex: 1, fontSize: 16, color: '#333', },
  passwordIcon: { padding: 5, },
  forgetPasswordTextContainer: { width: '100%', alignItems: 'flex-end', marginTop: 10, },
  forgetPasswordText: { fontSize: 16, color: 'tomato', },
  loginPromptContainer: { marginTop: 40, alignItems: 'center', },
  loginBtn: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', backgroundColor: 'tomato', borderRadius: 30, padding: 12, width: '80%', },
  loginBtnText: {fontSize: 18,color: '#fff',fontWeight: 'bold',marginRight: 10,},
  loginArrowIcon: { fontSize: 20, color: '#fff', },
  signupPromptContainer: { flexDirection: 'row', justifyContent: 'center', marginTop: 40, },
  toSignupText: { fontSize: 16, color: '#666', },
  highlightText: { fontSize: 16, color: 'tomato', fontWeight: 'bold', },
  footerText: { textAlign: 'center', color: '#999', fontSize: 14, marginTop: 50, },
});