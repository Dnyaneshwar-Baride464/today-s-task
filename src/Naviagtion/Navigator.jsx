import React from 'react'
import { createStackNavigator } from '@react-navigation/stack'
import { NavigationContainer } from '@react-navigation/native'
import Login from '../Screens/Login'
import CreateAccount from '../Screens/CreateAccount'
import ForgotPassword from '../Screens/ForgotPassword'
import GetStarted from '../Screens/GetStarted'


const Stack = createStackNavigator()
const Navigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name='Login' component={Login}
          options={{
            headerShown: false
          }} />
        <Stack.Screen name='CreateAccount' component={CreateAccount} />
        <Stack.Screen name='ForgotPassword' component={ForgotPassword} />
        <Stack.Screen name='GetStarted' component={GetStarted} 
        options={{
            headerShown: false
          }}/>


      </Stack.Navigator>
    </NavigationContainer>

  )
}

export default Navigator;


