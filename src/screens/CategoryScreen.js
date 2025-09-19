import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  FlatList, 
  Image,
  Dimensions,
} from 'react-native';
import Header from '../components/Header';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';
import Icon from 'react-native-vector-icons/FontAwesome5'; // Добавляем иконки

const { width } = Dimensions.get('window');

const CategoryScreen = ({ route, navigation }) => {
  const renderCategory = ({ item }) => {
    return (
      <TouchableOpacity 
        style={styles.categoryCard} 
        onPress={() => navigation.navigate('Detailed', { category: item, title: route.params.category.category })}
      >
        <View style={styles.info}>
          <Icon name={item.icon || 'info-circle'} size={24} color="#FFD700" style={styles.categoryIcon} />
          <Text style={styles.categoryTitle}>{item.title}</Text>
          <Text 
            numberOfLines={2} 
            ellipsizeMode="tail"
            style={styles.categoryText}
          >
            {item.content}
          </Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <LinearGradient
      colors={['#1A3C34', '#A93226', '#1A3C34']} 
      style={styles.gradient}
    >
      <Header title={route.params.category.category} />
      <SafeAreaView style={styles.container}>
        <FlatList
          data={route.params.category.data}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderCategory}
          numColumns={1}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
          showsHorizontalScrollIndicator={false}
        />
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  container: {
    flex: 1,
    paddingHorizontal: 15,
    alignItems: 'center',
  },
  listContainer: {
    paddingVertical: 20,
    gap: 15,
    paddingBottom: 20,
  },
  categoryCard: {
    flexDirection: 'row',
    width: width - 30,
    padding: 15,
    borderWidth: 2,
    borderColor: '#FFD700', // Золотая обводка
    borderRadius: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.4)', // Полупрозрачный тёмный фон
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  categoryIcon: {
    marginBottom: 8,
  },
  categoryTitle: {
    fontSize: 20,
    color: '#FFD700', // Золотой цвет
    fontWeight: '600',
    marginBottom: 5,
  },
  categoryText: {
    fontSize: 15,
    color: '#FFFFFF',
    lineHeight: 20,
  },
});

export default CategoryScreen;