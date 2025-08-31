import { createStackNavigator } from "@react-navigation/stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

// Screens
import SplashScreen from "../pages/SplashScreen";
// import WelcomeScreen from "../pages/WelcomeScreen";
import RegisterScreen from "../pages/RegisterScreen";
import LoginScreen from "../pages/LoginScreen";
import DashboardLearning from "../pages/DashboardLearning";
import DashboardRoutine from "../pages/DashboardRoutine";

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

// Bottom Tab Navigator
function DashboardTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#42C9C6",
        tabBarInactiveTintColor: "gray",
        tabBarIcon: ({ color, size }) => {
          let iconName;
          if (route.name === "Learning") {
            iconName = "book-outline";
          } else if (route.name === "Routine") {
            iconName = "calendar-outline";
          }
          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Learning" component={DashboardLearning} />
      <Tab.Screen name="Routine" component={DashboardRoutine} />
    </Tab.Navigator>
  );
}

// Main Stack Navigator
export default function Navigations() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="Splash" component={SplashScreen} />
      {/* <Stack.Screen name="Welcome" component={WelcomeScreen} /> */}
      <Stack.Screen name="Register" component={RegisterScreen} />
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Dashboard" component={DashboardTabs} />
    </Stack.Navigator>
  );
}
