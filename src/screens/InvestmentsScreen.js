import React, { useContext, useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  StyleSheet 
} from 'react-native';
import { FinanceContext } from '../context/FinanceProvider';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';
import { SafeAreaView } from 'react-native-safe-area-context';

const InvestmentsScreen = ({ navigation }) => {
  const { goals, addGoal } = useContext(FinanceContext);
  const [investment, setInvestment] = useState('');
  const [amount, setAmount] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [years, setYears] = useState('');

  const handleAddInvestment = () => {
    if (!investment || !amount || !interestRate || !years) return;
    addGoal({
      id: Date.now().toString(),
      investment,
      amount: parseFloat(amount),
      interestRate: parseFloat(interestRate),
      years: parseInt(years),
    });

    setInvestment('');
    setAmount('');
    setInterestRate('');
    setYears('');
  };

  const renderInvestment = ({ item }) => (
    <TouchableOpacity 
      onPress={() => navigation.navigate('InvestmentsDetailed', { investment: item })}
      style={styles.investmentCard}
    >
      <View style={styles.cardHeader}>
        <Icon name="trending-up" size={24} color="#FFD700" />
        <Text style={styles.investmentTitle}>{item.investment}</Text>
      </View>
      <Text style={styles.investmentText}><Icon name="cash-outline" size={18} color="#FFD700" /> Amount: ${item.amount.toFixed(2)}</Text>
      <Text style={styles.investmentText}><Icon name="stats-chart-outline" size={18} color="#FFD700" /> Rate: {item.interestRate}% per year</Text>
      <Text style={styles.investmentText}><Icon name="hourglass-outline" size={18} color="#FFD700" /> Duration: {item.years} years</Text>
    </TouchableOpacity>
  );

  return (
    <LinearGradient
      colors={['#1A3C34', '#A93226', '#1A3C34']} // Зелено-красный градиент
      style={styles.container}
    >
      <SafeAreaView style={styles.safeArea}>
        <Text style={styles.title}>Add Your Investments</Text>
        
        <View style={styles.inputContainer}>
          <Icon name="business-outline" size={20} color="#FFD700" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Investment Name (Stock, Crypto, Bond)"
            value={investment}
            onChangeText={setInvestment}
            placeholderTextColor="#FFD700"
          />
        </View>

        <View style={styles.inputContainer}>
          <Icon name="cash-outline" size={20} color="#FFD700" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Amount ($)"
            keyboardType="numeric"
            value={amount}
            onChangeText={setAmount}
            placeholderTextColor="#FFD700"
          />
        </View>

        <View style={styles.inputContainer}>
          <Icon name="stats-chart-outline" size={20} color="#FFD700" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Annual Interest Rate (%)"
            keyboardType="numeric"
            value={interestRate}
            onChangeText={setInterestRate}
            placeholderTextColor="#FFD700"
          />
        </View>

        <View style={styles.inputContainer}>
          <Icon name="hourglass-outline" size={20} color="#FFD700" style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            placeholder="Duration (years)"
            keyboardType="numeric"
            value={years}
            onChangeText={setYears}
            placeholderTextColor="#FFD700"
          />
        </View>
        
        <TouchableOpacity style={styles.addButton} onPress={handleAddInvestment}>
          <Icon name="add-circle" size={20} color="#FFD700" style={styles.buttonIcon} />
          <Text style={styles.addButtonText}>Add Investment</Text>
        </TouchableOpacity>
        
        <FlatList
          data={goals}
          keyExtractor={(item) => item.id}
          renderItem={renderInvestment}
          contentContainerStyle={styles.listContainer}
        />
      </SafeAreaView>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 15,
  },
  safeArea: {
    flex: 1,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    marginBottom: 20,
    color: '#FFD700', // Золотой цвет
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)', // Полупрозрачный белый
    paddingHorizontal: 12,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#FFD700', // Золотая обводка
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    paddingVertical: 10,
    color: '#FFD700',
    fontSize: 16,
  },
  addButton: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#2E4F4F', // Тёмно-зелёный
    padding: 12,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#FFD700', // Золотая обводка
  },
  buttonIcon: {
    marginRight: 8,
  },
  addButtonText: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: '600',
  },
  listContainer: {
    paddingBottom: 20,
  },
  investmentCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)', // Полупрозрачный фон
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#FFD700', // Золотая обводка
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  investmentTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#FFD700',
    marginLeft: 10,
  },
  investmentText: {
    fontSize: 15,
    color: '#FFFFFF',
    marginTop: 5,
  },
});

export default InvestmentsScreen;