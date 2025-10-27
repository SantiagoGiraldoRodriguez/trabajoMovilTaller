import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import stackNavigator from "./src/navigation/StackNavigator";
import StackNavigator from "./src/navigation/StackNavigator";

const App = () =>{
  return(
    <NavigationContainer>
      <StackNavigator />
    </NavigationContainer>
  )
}


export default App