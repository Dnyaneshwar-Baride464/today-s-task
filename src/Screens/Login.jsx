import { StyleSheet, Text, View, TouchableOpacity, TextInput, Image } from 'react-native'
import React from 'react'
import Color from '../styles/Colors'
import FontSizes from '../../src/styles/FontSizes'
import Margins from '../styles/margin'
import { useNavigation } from '@react-navigation/native'


const App = () => {
  const Navigation = useNavigation()
  const GoogleImg = require('../Assets/Buttons.png')
  return (
    <View style={styles.container}>

      <View style={styles.welcomWrapper}>
        <Text style={styles.welcome}>Welcome
          Back!
        </Text>
      </View>

      <View>
        <TextInput style={styles.input} />
        <TextInput style={styles.PasswordInput} />
      </View>
      <TouchableOpacity style={styles.forgotPassword} onPress={() => Navigation.navigate('ForgotPassword')}>
        <Text style={styles.forgotTxt}>
          Forgot Password?
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.loginBtn} onPress={() => Navigation.navigate('GetStarted')}>
        <Text stye={styles.loginText}>
          Login
        </Text>
      </TouchableOpacity>

      <View style={styles.ContinueWithContainer}>
        <View style={styles.contnueWith}>
          <Text style={styles.ContinueWithTxt}>- OR Continue with -</Text>

          <View style={styles.footerButton}>
            <Image source={GoogleImg}/>
          </View>
          <View style={{justifyContent:'space-evenly', flexDirection:'row', height:17, width:'194', marginTop:28}}>
            
            <Text style={{fontSize:14}}>Create an Account  </Text>
            
          
            <TouchableOpacity  onPress={() => Navigation.navigate('CreateAccount')}>
              <Text  style={styles.signUp}>SignUp</Text>
            </TouchableOpacity>
     
        


        </View>

      </View>

    </View>
    </View>
  )
}

export default App

const styles = StyleSheet.create({

  container: {
    flex: 1,
  },

  welcome: {
    fontSize: FontSizes.XXl,
    fontWeight: 700,
  },

  welcomWrapper: {
    height: 83,
    width: 185,
    marginLeft: 32,
    marginTop: Margins.MarginSmall
  },

  input: {
    height: 55,
    width: 317,
    borderRadius: 10,
    marginTop: Margins.extraSmallMargin,
    marginLeft: 32,
    borderWidth: 1,
    backgroundColor: Color.inputColor,
  },

  PasswordInput: {
    height: 55,

    width: 317,
    borderRadius: 10,
    marginTop: Margins.smallest,
    marginLeft: 32,
    borderWidth: 1,
    backgroundColor: 'Orange',
  },

  loginBtn: {
    height: 55,
    width: 317,
    borderRadius: 4,
    backgroundColor: Color.buttonColor,
    marginTop: Margins.smallMargin,
    marginLeft: 32,
    justifyContent: 'center',
    alignItems: 'center'
  },
  loginText: {
    textAlign: 'center',
    fontSize: 20,
    color:'white'
  },
  forgotPassword: {
    marginLeft: 242,
    marginTop: Margins.smallestOne,
  },
  forgotTxt:{
    color:Color.buttonColor
  },

  
  ContinueWithContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    // height:136,
    // width:194
    marginTop:74
  },

  contnueWith: {
    alignItems: 'center',
    justifyContent: 'center',
    height: 15,
    width: 125,
    marginTop:74
  },

  ContinueWithTxt: {
    textAlign: 'center'
  },
  footerButton:{
    marginTop:35,
  },
  signUp:{
    color:Color.buttonColor,
    textDecorationLine:'underline'
  }
  
})