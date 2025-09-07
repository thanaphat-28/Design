import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { useAuth } from "../App";

import LOGINSREEN from "../pages/LOGINSREEN";
import HOMESCREEN from "../pages/HOMESCREEN";
import ACTIVITY from "../pages/ACTIVITY";
import PROFILE from "../pages/PROFILE";
import SETTINGS from "../pages/SETTINGS";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  return (
    <Tab.Navigator>
      <Tab.Screen name="Home" component={HOMESCREEN} />
      <Tab.Screen name="Activity" component={ACTIVITY} />
      <Tab.Screen name="Profile" component={PROFILE} />
      <Tab.Screen name="Settings" component={SETTINGS} />
    </Tab.Navigator>
  );
}

export default function Navigations() {
  const { user } = useAuth();

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      {!user ? (
        <Stack.Screen name="Login" component={LOGINSREEN} />
      ) : (
        <Stack.Screen name="MainTabs" component={MainTabs} />
      )}
    </Stack.Navigator>
  );
}
