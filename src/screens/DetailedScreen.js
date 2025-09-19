import React, { useContext, useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  Image,
  Dimensions,
  ScrollView,
} from 'react-native';
import Header from '../components/Header';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/FontAwesome5'; // Добавляем иконки

const { width } = Dimensions.get('window');

const DetailedScreen = ({ route, navigation }) => {
  const item = route.params.category;

  return (
    <LinearGradient
      colors={['#1A3C34', '#A93226', '#1A3C34']} 
      style={styles.gradient}
    >
      <Header title={route.params.title} />
      <SafeAreaView style={styles.container}>
        <ScrollView contentContainerStyle={styles.scrollContainer}>
          {/* <Image source={item.fullImg} style={styles.categoryImage} /> */}
          <View style={styles.contentContainer}>
            <Icon name={item.icon || 'info-circle'} size={30} color="#FFD700" style={styles.contentIcon} />
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.categoryText}>{item.content}</Text>
          </View>
        </ScrollView>
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flexGrow: 1,
    alignItems: 'center',
    padding: 15,
  },
  scrollContainer: {
    alignItems: 'center',
    paddingBottom: 20,
  },
  contentContainer: {
    width: width - 30,
    padding: 15,
    backgroundColor: 'rgba(0, 0, 0, 0.4)', // Полупрозрачный тёмный фон
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#FFD700', // Золотая обводка
    marginTop: 20,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  contentIcon: {
    alignSelf: 'flex-start',
    marginBottom: 10,
  },
  categoryImage: {
    width: width - 30,
    height: 200,
    resizeMode: 'cover',
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#FFD700', // Золотая обводка
    marginTop: 10,
  },
  title: {
    fontSize: 24,
    color: '#FFD700', // Золотой цвет
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'left',
  },
  categoryText: {
    fontSize: 16,
    color: '#FFFFFF',
    lineHeight: 24,
    textAlign: 'left',
  },
});

export default DetailedScreen;