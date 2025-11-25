import React from "react";
import { createStackNavigator } from "@react-navigation/stack";
import { NavigationContainer } from "@react-navigation/native";
import TaskScreen from "../app/(drawer)/(tabs)/TaskScreen"; 
import SignIn from "../screens/SignIn"; 
import SignUp from "../screens/SignUp";

const Stack = createStackNavigator();

const Navigation = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="TaskScreen">
        <Stack.Screen name="TaskScreen" component={TaskScreen} />
        <Stack.Screen name="SignIn" component={SignIn} />
        <Stack.Screen name="SignUp" component={SignUp} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Navigation;
