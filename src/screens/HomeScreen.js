import React, { useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet,
  Linking,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import axios from 'axios';
import Icon from 'react-native-vector-icons/FontAwesome5';
import financeTopics from '../helpers/financeTopics'; 
import { SafeAreaView } from 'react-native-safe-area-context';
import FontAwesome from '@expo/vector-icons/FontAwesome';

const HomeScreen = ({ navigation }) => {
  const [cryptoRates, setCryptoRates] = useState({ BTC: 'N/A', ETH: 'N/A', BNB: 'N/A' });
  const [currentDateTime, setCurrentDateTime] = useState('');
  const [error, setError] = useState(null);

  const handlePolicy = () => {
      Linking.openURL('https://wealthivae.icu/petrolyt-policy');
    };

  useEffect(() => {
    fetchCryptoRates();
    updateDateTime();

    const timeInterval = setInterval(() => {
      updateDateTime();
    }, 60000); 

    const priceInterval = setInterval(() => {
      fetchCryptoRates();
    }, 300000); 

    return () => {
      clearInterval(timeInterval);
      clearInterval(priceInterval);
    };
  }, []);

  const fetchCryptoRates = async () => {
    try {
      const response = await axios.get(
        'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,binancecoin&vs_currencies=usd'
      );
  
      if (response.data?.bitcoin && response.data?.ethereum && response.data?.binancecoin) {
        setCryptoRates({
          BTC: response.data.bitcoin.usd.toFixed(2),
          ETH: response.data.ethereum.usd.toFixed(2),
          BNB: response.data.binancecoin.usd.toFixed(2),
        });
        setError(null);
      } else {
        throw new Error('Invalid data format');
      }
    } catch (error) {
      console.error('Error fetching crypto rates:', error);
      setCryptoRates({ BTC: 'N/A', ETH: 'N/A', BNB: 'N/A' });
      setError('⚠️ Unable to load rates');
  
      if (error.response?.status === 429) {
        console.log('Too many requests. Retrying in 30 seconds...');
        setTimeout(fetchCryptoRates, 30000); 
      }
    }
  };
  

  const updateDateTime = () => {
    const now = new Date();
    const formattedDate = now.toLocaleDateString();
    const formattedTime = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setCurrentDateTime(`${formattedDate} ${formattedTime}`);
  };

  const renderCategory = ({ item }) => {
    // console.log(item)
    return(
    <TouchableOpacity 
      style={styles.categoryCard} 
      onPress={() => navigation.navigate('Category', { category: item })}
    >
      <Image source={item.image} style={styles.categoryIcon} />
      <Text style={styles.categoryText}>{item.category}</Text>
    </TouchableOpacity>
    )
  }

  return (
    <LinearGradient
      colors={['#1A3C34', '#A93226', '#1A3C34']} // Зелено-красный градиент
      style={styles.container}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <View style={styles.header}>
          <View style={styles.cryptoContainer}>
            <View style={styles.cryptoItem}>
              <FontAwesome name="bitcoin" size={24} color="#FFD700" style={styles.cryptoIcon} />
              <Text style={styles.currencyText}>BTC: ${cryptoRates.BTC}</Text>
            </View>
            <View style={styles.cryptoItem}>
              <Icon name="ethereum" size={24} color="#FFD700" style={styles.cryptoIcon} />
              <Text style={styles.currencyText}>ETH: ${cryptoRates.ETH}</Text>
            </View>
            <View style={styles.cryptoItem}>
              <Icon name="coins" size={24} color="#FFD700" style={styles.cryptoIcon} />
              <Text style={styles.currencyText}>BNB: ${cryptoRates.BNB}</Text>
            </View>
          </View>
          <View style={styles.dateContainer}>
            <TouchableOpacity style={styles.button} onPress={handlePolicy}>
              <Text style={styles.dateText}>Privacy Policy</Text>
            </TouchableOpacity>
          <View style={[styles.dateContainer, {flexDirection: 'row'}]}>
            <Icon name="calendar-alt" size={18} color="#FFD700" style={styles.dateIcon} />
            <Text style={styles.dateText}>{currentDateTime}</Text>
          </View>
          </View>
        </View>

        {error && <Text style={styles.errorText}>{error}</Text>}

        <Text style={styles.title}>Home Dashboard</Text>
        <FlatList
          data={financeTopics}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderCategory}
          numColumns={2} 
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false} 
          showsHorizontalScrollIndicator={false} 
        />
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 15,
    borderBottomWidth: 2,
    borderBottomColor: '#FFD700',
  },
  cryptoContainer: {
    flexDirection: 'column',
    gap: 8,
  },
  cryptoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    padding: 8,
    borderRadius: 10,
  },
  cryptoIcon: {
    marginRight: 8,
  },
  currencyText: {
    fontSize: 16,
    color: '#FFD700',
    fontWeight: 'bold',
  },
  dateContainer: {
    flexDirection: 'column',
    alignItems: 'center',
    gap: 10,
  },
  dateIcon: {
    marginRight: 5,
  },
  dateText: {
    fontSize: 14,
    color: '#FFD700',
  },
  errorText: {
    color: '#FF4500',
    fontSize: 14,
    textAlign: 'center',
    marginVertical: 10,
    backgroundColor: 'rgba(255, 69, 0, 0.1)',
    padding: 5,
    borderRadius: 5,
  },
  title: {
    fontSize: 24,
    color: '#FFD700',
    fontWeight: '700',
    textAlign: 'center',
    marginVertical: 15,
    textTransform: 'uppercase',
  },
  categoryCard: {
    height: 160,
    width: 170,
    backgroundColor: '#2E4F4F',
    margin: 8,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#FFD700',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 15,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  categoryIcon: {
    height: 50,
    width: 50,
    marginBottom: 10,
  },
  categoryText: {
    textAlign: 'center',
    fontSize: 18,
    color: '#FFD700',
    fontWeight: '600',
  },
  listContainer: {
    paddingBottom: 100,
  },
});

export default HomeScreen;