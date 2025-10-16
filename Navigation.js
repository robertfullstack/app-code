import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import HomeScreen from './screens/HomeScreen.js'; // Use .js em vez de .JS
import DetailsScreen from './screens/DetailsScreen.js';
import PageBodyFull from './screens/PageBodyFull.js';
import UpperForbody from './screens/UpperForbody.js'

const Stack = createStackNavigator();

function AppNavigation() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Home">
                <Stack.Screen name="Home" component={HomeScreen} />
                <Stack.Screen name="PageBodyFull" component={PageBodyFull} />
                <Stack.Screen name="UpperForbody" component={UpperForbody} />
                <Stack.Screen name="Details" component={DetailsScreen} />
            </Stack.Navigator>
        </NavigationContainer>
    );
}

export default AppNavigation;
