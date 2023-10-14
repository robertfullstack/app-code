import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Image } from 'react-native';
import { useNavigation } from '@react-navigation/native';

function HomeScreen() {
  const navigation = useNavigation();

  // Função para navegar para a tela de detalhes
  const goToDetails = () => {
    navigation.navigate('Details');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Página Inicial</Text>
      <Text style={styles.subHeading}>Desafios</Text>

      {/* Botão para ir para a tela de detalhes */}
      <TouchableOpacity style={styles.button} onPress={goToDetails}>
        <Text>Ir para Detalhes</Text>
      </TouchableOpacity>

      <Text style={styles.subHeading}>Foco corporal</Text>

      <View style={styles.imageContainer}>
        {/* Componente reutilizável para exibir uma imagem com sombra e bordas arredondadas */}
        <TouchableImage
          source={require('../images/image-treino-01.png')}
        />
        <TouchableImage
          source={require('../images/image-treino-02.png')}
        />
        <TouchableImage
          source={require('../images/image-treino-03.png')}
        />
      </View>

      <View style={styles.imageContainer}>
        <TouchableImage
          source={require('../images/image-foco-corporal-01.png')}
        />
        <TouchableImage
          source={require('../images/image-foco-corporal-02.png')}
        />
      </View>
    </View>
  );
}

// Componente reutilizável para exibir imagens com sombra e bordas arredondadas
function TouchableImage({ source }) {
  const navigation = useNavigation();

  const goToDetails = () => {
    navigation.navigate('Details');
  };

  return (
    <TouchableOpacity onPress={goToDetails} style={styles.imageTouchable}>
      <Image source={source} style={styles.image} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  subHeading: {
    fontSize: 14,
    fontWeight: '900',
    marginTop: 16,
  },
  button: {
    backgroundColor: 'lightblue',
    padding: 8,
    marginTop: 8,
    borderRadius: 5,
  },
  imageContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 8,
  },
  imageTouchable: {
    width: 200,
    height: 200,
    elevation: 5,
    borderRadius: 15,
    overflow: 'hidden',
  },
  image: {
    flex: 1,
    width: null,
    height: null,
    resizeMode: 'cover',
  },
});

export default HomeScreen;
