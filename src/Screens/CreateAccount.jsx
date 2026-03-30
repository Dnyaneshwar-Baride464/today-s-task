import{ StyleSheet, Text, View, TouchableOpacity, TextInput } from 'react-native'
import React from 'react'
import Color from '../styles/Colors'


const CreateAccount = () => {
  return (
    <View style={styles.container}>

      <View style={styles.CreateAcntWrapper}>
        <Text style={styles.CreateAcnt}>Create an 
account
        </Text>
      </View>

      <View>
        <TextInput style={styles.input} />
        <TextInput style={styles.PasswordInput} />
          <TextInput style={styles.confirmPassword} />
      </View>
      
      <View>
      <Text>      By clicking the Register button, you agree to the public offer</Text>
      </View>

      <TouchableOpacity style={styles.loginBtn}>
      <Text stye={styles.loginText}>
        Login
        </Text>
      </TouchableOpacity>

    </View>
  )
}

export default CreateAccount

const styles = StyleSheet.create({

container:{
  flex:1,
},

  CreateAcnt: {
    fontSize: 36,
    fontWeight: 700
  },

  CreateAcntWrapper: {
    height: 83,
    width: 185,
    marginLeft: 32,
    marginTop:63
  },

  input: {
    height: 55,
    width: 317,
    borderRadius: 10,
    marginTop: 42,
    marginLeft: 32,
    borderWidth: 1,
    backgroundColor: Color.inputColor
  },

  PasswordInput: {
    height: 55,
    
    width: 317,
    borderRadius: 10,
    marginTop: 31,
    marginLeft: 32,
    borderWidth: 1,
    backgroundColor: 'Orange',
  },
  confirmPassword:{
    height: 55,    
    width: 317,
    borderRadius: 10,
    marginTop: 31,
    marginLeft: 32,
    borderWidth: 1,
    backgroundColor: Color.passWordColor
  },

  loginBtn: {
    height: 55,
    width: 317,
    borderRadius: 4,
    borderWidth:2,
    backgroundColor: Color.buttonColor,
    marginTop:74,
    marginLeft:32,
    justifyContent:'center',
    alignItems:'center'
  },
  loginText:{
    textAlign:'center',
    fontSize:20
  },
  forgotPassword:{
    marginLeft:242,
    marginTop:16
  }
})