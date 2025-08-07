import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React, { useState } from 'react'
import Ionicons from "react-native-vector-icons/Ionicons"
import SimpleLineIcons from "react-native-vector-icons/SimpleLineIcons"
import { colors } from '../utils/color'
import { fonts } from '../utils/fonts'
import { TextInput } from 'react-native'
import { useNavigation } from '@react-navigation/native'



const LoginScreen = () => {
    const navigation = useNavigation()
    const [secureEntery,setSecureEntery]=useState(true)

    const handleGoBack = () => {
        navigation.goBack()
    }
    const handleSignup = () => {
        navigation.navigate("SIGNUP")
    }



  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.backbuttonwrapper} onPress={handleGoBack}><Ionicons name={"arrow-back-outline"} color={colors.primary} size={25}/></TouchableOpacity>
      <View style={styles.textContainer}>
        <Text style={styles.headingText}>Hey,</Text>
        <Text style={styles.headingText}>Welcome</Text>
        <Text style={styles.headingText}>Back</Text>
      </View>
      {/* form*/}
      <View style={styles.formContainer}>
        <View style={styles.inputContainer}>
        <Ionicons name={"mail-outline"} size={30} color={colors.secondary}/>   
            <TextInput style={styles.testinput}
            placeholder='Enter your email' placeholderTextColor={colors.secondary} keyboardType='email-address'/>
        </View>
        <View style={styles.inputContainer}>
            <SimpleLineIcons name={"lock"} size={30} color={colors.secondary}/>   
            <TextInput style={styles.testinput}
            placeholder='Enter your password' placeholderTextColor={colors.secondary} secureTextEntry={secureEntery} />
            <TouchableOpacity onPress={() => {
                setSecureEntery((prev) => !prev)
            }}><SimpleLineIcons name={"eye"} size={20} color={colors.secondary}/></TouchableOpacity> 

        </View>
        <TouchableOpacity>
            <Text style={styles.forgetpasswordtext}>Forgot Password?</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.loginbuttonwrapper}>
            <Text style={styles.logintext}>Login</Text>
        </TouchableOpacity>
        <Text style={styles.continuetext}>or continue with</Text>
        <TouchableOpacity style={styles.googleButtonContainer}>
            <Image source={require("../assets/Google.png")} style={styles.googleimage}/>
            <Text style= {styles.googletext}>Google</Text>
        </TouchableOpacity>
        <View style={styles.footercontainer}>
           <Text style={styles.accounttext}>Don't have an account?</Text>
           <TouchableOpacity onPress={handleSignup}>
            <Text style={styles.signuptext}>Sign Up</Text>
            </TouchableOpacity> 
        </View>
      </View>
    </View>
  )
}

export default LoginScreen

const styles = StyleSheet.create({
    container:{
        flex: 1,
        backgroundColor: colors.white,
        padding: 20,
    },
    backbuttonwrapper:{
        height: 40,
        width: 40,
        backgroundColor:colors.gray,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
        marginTop:40,
    },
    textContainer: {
        marginVertical:20,
    },
    headingText:{
        fontSize: 32,
        color: colors.primary,
        fontFamily: fonts.SemiBold,       
    },
    formContainer:{
        marginTop: 20,
    },
    inputContainer:{
        borderWidth: 1,
        borderColor: colors.secondary,
        borderRadius:100,
        paddingHorizontal: 20,
        flexDirection: "row",
        alignItems: "center",
        padding: 2,
        marginVertical:10,
    },
    testinput:{
        flex: 1,
        paddingHorizontal:10,
        fontFamily: fonts.Light,
        color: colors.primary,
    },
    forgetpasswordtext:{
        textAlign: "right",
        color: colors.primary,
        fontfamily: fonts.SemiBold,
        marginVertical: 10,
    },
    loginbuttonwrapper:{
        backgroundColor: colors.primary,
        borderRadius:100,
        marginTop:20,
    },
    logintext:{
        color: colors.white,
        fontSize:20,
        fontfamily: fonts.SemiBold,
        textAlign:"center",
        padding: 10,
    },
    continuetext: {
        textAlign:"center",
        marginVertical:20,
        fontSize:14,
        fontfamily:fonts.Regular,
        color: colors.primary,
    },
    googleButtonContainer:{
        flexDirection: "row",
        borderWidth: 2,
        borderColor: colors.primary,
        borderRadius: 100,
        justifyContent: "center",
        alignItems: "center",
        padding: 10,
        gap:10,
    },
    googleimage:{
        height:20,
        width: 20,
    },
    googletext:{
        fontSize: 20,
        fontFamily: fonts.SemiBold,
    },
    footercontainer:{
        flexDirection: "row",
        justifyContent: "center",
        alignItems:"center",
        marginVertical: 20,
        gap: 5,
    },
    accounttext:{
        color: colors.primary,
        fontfamily: fonts.Regular,
    },
    signuptext:{
        color: colors.primary,
        fontFamily: fonts.Bold,
    }
})