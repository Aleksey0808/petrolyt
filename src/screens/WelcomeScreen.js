import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/FontAwesome5'; // Добавляем иконки

const WelcomeScreen = ({ navigation }) => {
  return (
    <LinearGradient
      colors={['#1A3C34', '#A93226', '#1A3C34']} // Зелено-красный градиент
      style={styles.container}
    >
      <View style={styles.header}>
        <Icon name="gem" size={40} color="#FFD700" style={styles.headerIcon} />
        <Text style={styles.title}>PETROLYT</Text>
      </View>

      <Image
        source={require('../../assets/logoAndroid.png')}
        style={styles.img}
      />

      <Text style={styles.description}>
        Learn finances easily! Control your investments and predict your future income!
      </Text>

      <TouchableOpacity
        style={styles.startButton}
        onPress={() => navigation.navigate('Home')}
      >
        <Icon name="play" size={20} color="#FFD700" style={styles.buttonIcon} />
        <Text style={styles.startButtonText}>Start Now</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'space-around',
    alignItems: 'center',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 40,
  },
  headerIcon: {
    marginRight: 10,
  },
  img: {
    height: 120,
    width: 120,
    borderRadius: 15,
    borderWidth: 3,
    borderColor: '#FFD700', // Золотая обводка
    marginVertical: 20,
  },
  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#FFD700', // Золотой цвет текста
    textAlign: 'center',
    textShadowColor: '#A93226',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  description: {
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    paddingHorizontal: 20,
    lineHeight: 26,
    backgroundColor: 'rgba(0, 0, 0, 0.5)', // Полупрозрачный фон
    borderRadius: 10,
    padding: 15,
  },
  startButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2E4F4F', // Тёмно-зелёный фон кнопки
    borderRadius: 20,
    borderWidth: 3,
    borderColor: '#FFD700', // Золотая обводка
    height: 60,
    width: 200,
    marginBottom: 40,
  },
  buttonIcon: {
    marginRight: 10,
  },
  startButtonText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFD700', 
  },
});

export default WelcomeScreen;