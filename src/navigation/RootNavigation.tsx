import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import StackNavigation from "./StackNavigation";
import ProfileScreen from "../screens/ProfileScreen";
import CartScreen from "../screens/CartScreen";

const Tab = createBottomTabNavigator();

export default function RootNavigation() {
    return (
        <Tab.Navigator
            screenOptions={({ route }) => ({
                headerShown: false,

                tabBarIcon: ({ focused, color, size }) => {
                    let iconName: any;

                    if (route.name === "HomeTab") {
                        iconName = focused ? "home" : "home-outline";
                    }
                    else if (route.name === "Cart") {
                        iconName = focused ? "cart" : "cart-outline"

                    }
                    else if (route.name === "Profile") {
                        iconName = focused ? "person" : "person-outline";
                    }

                    return <Ionicons name={iconName} size={size} color={color} />;
                },

                tabBarActiveTintColor: "blue",
                tabBarInactiveTintColor: "gray",
            })}
        >
            <Tab.Screen
                name="HomeTab"
                component={StackNavigation}
                options={{ title: "Home" }}
            />

            <Tab.Screen
                name="Cart"
                component={CartScreen}
            />

            <Tab.Screen
                name="Profile"
                component={ProfileScreen}
            />
        </Tab.Navigator>
    );
}