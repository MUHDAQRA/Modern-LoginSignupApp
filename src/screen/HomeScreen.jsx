import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { colors } from '../utils/color'
import { fonts } from '../utils/fonts'
import { useNavigation } from '@react-navigation/native'

const HomeScreen = () => {
    const navigation = useNavigation()

    const handleLogin = () => {
        navigation.navigate("LOGIN")
    }

    const handleSignup = () => {
        navigation.navigate("SIGNUP")
    }
  return (
    <View style={styles.container}>
      <Image source={require("../assets/logo.png")} style={styles.logo}/>
      <Image source={require("../assets/man.png")} style={styles.bannerImage}/>
      <Text style={styles.title}>Lorem ipsum dolor.</Text>
      <Text style={styles.subtitle}>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore </Text>
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={[styles.loginbuttonwrapper,{backgroundColor: colors.primary,}]} onPress={handleLogin}>
            <Text style={styles.loginbuttontext}>Login</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.loginbuttonwrapper]} onPress={handleSignup}>
            <Text style={styles.signupButtontext}>Sign-up</Text>
        </TouchableOpacity>

      </View>
      
    </View>
  )
}

export default HomeScreen

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.white,
        alignItems: "center"
        
    },
    logo:{
        height: 40,
        width: 140,
        marginVertical: 50,

    },
    bannerImage:{
        height: 250,
        width: 231,
        marginVertical: 20
    },
    title: {
        fontSize: 38,
        fontFamily:fonts.SemiBold,
        paddingHorizontal: 20,
        textAlign: "center",
        color:colors.primary,
        marginTop: 25,
    },
    subtitle: {
        fontSize: 16,
        textAlign: "center",
        color: colors.secondary,
        fontFamily: fonts.Medium,
    },
    buttonContainer:{
        flexDirection: "row",
        marginTop: 50,
        borderWidth:1,
        borderColor: colors.primary,
        width:"80%",
        height:60,
        borderRadius: 100,
    },
    loginbuttonwrapper: {
        justifyContent: "center",
        alignItems: "center",
        width:"50%",
        
        borderRadius: 100

    },
    loginbuttontext:{
        color: colors.white,
        fontSize: 18,
        fontFamily: fonts.SemiBold,

    },
    signupButtontext:{
        fontSize: 18,
        fontFamily: fonts.SemiBold,

    }

    
})