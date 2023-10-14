import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';

function HomeScreen() {
    const navigation = useNavigation();

    return (
        <View>
            <Text>Página Inicial</Text>
            <TouchableOpacity onPress={() => navigation.navigate('HomeScreen')}>
                <Text>Ir para Detalhes</Text>
            </TouchableOpacity>
        </View>
    );
}

export default HomeScreen;
