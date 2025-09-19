import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  Alert,
  ScrollView
} from 'react-native';
import { Picker } from '@react-native-picker/picker';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { LineChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { SafeAreaView } from 'react-native-safe-area-context';

const { width } = Dimensions.get('window');

const InflationCalculatorScreen = () => {
  const [amount, setAmount] = useState('');
  const [years, setYears] = useState('');
  const [inflationRate, setInflationRate] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [futureValue, setFutureValue] = useState(null);
  const [chartData, setChartData] = useState([]);

  const calculateInflation = () => {
    if (!amount || isNaN(amount) || !years || isNaN(years) || !inflationRate || isNaN(inflationRate)) {
      Alert.alert('Invalid Input', 'Please enter valid numbers for all fields.');
      return;
    }

    const initialAmount = parseFloat(amount);
    const rate = parseFloat(inflationRate) / 100;
    const time = parseInt(years, 10);
    
    let futureAmount = initialAmount;
    let yearlyValues = [initialAmount];

    for (let i = 1; i <= time; i++) {
      futureAmount *= (1 + rate);
      yearlyValues.push(futureAmount.toFixed(2));
    }

    setFutureValue(futureAmount.toFixed(2));
    setChartData(yearlyValues);
  };

  return (
    <LinearGradient
      colors={['#1A3C34', '#A93226', '#1A3C34']} // Зелено-красный градиент
      style={styles.gradient}
    >
      <SafeAreaView style={styles.container}>
        <ScrollView 
        showsVerticalScrollIndicator={false}
        style={{flex: 1}}>
        <Text style={styles.header}>Inflation Calculator</Text>

        <View style={styles.inputContainer}>
          <Icon name="currency-usd" size={20} color="#FFD700" style={styles.inputIcon} />
          <TextInput 
            style={styles.input} 
            placeholder="Amount" 
            value={amount} 
            onChangeText={setAmount} 
            keyboardType="numeric"
            placeholderTextColor="#FFD700"
          />
        </View>

        <View style={styles.inputContainer}>
          <Icon name="calendar-month" size={20} color="#FFD700" style={styles.inputIcon} />
          <TextInput 
            style={styles.input} 
            placeholder="Years" 
            value={years} 
            onChangeText={setYears} 
            keyboardType="numeric"
            placeholderTextColor="#FFD700"
          />
        </View>

        <View style={styles.inputContainer}>
          <Icon name="percent" size={20} color="#FFD700" style={styles.inputIcon} />
          <TextInput 
            style={styles.input} 
            placeholder="Inflation Rate (%)" 
            value={inflationRate} 
            onChangeText={setInflationRate} 
            keyboardType="numeric"
            placeholderTextColor="#FFD700"
          />
        </View>

        <View style={styles.pickerContainer}>
          <Picker 
            selectedValue={currency} 
            onValueChange={(itemValue) => setCurrency(itemValue)}
            style={styles.picker}
            dropdownIconColor="#FFD700"
          >
            <Picker.Item label="USD ($)" value="USD" />
            <Picker.Item label="EUR (€)" value="EUR" />
            <Picker.Item label="GBP (£)" value="GBP" />
            <Picker.Item label="RUB (₽)" value="RUB" />
          </Picker>
        </View>

        <TouchableOpacity style={styles.calculateButton} onPress={calculateInflation}>
          <Icon name="calculator" size={24} color="#FFD700" />
          <Text style={styles.calculateButtonText}>Calculate</Text>
        </TouchableOpacity>

        {futureValue && (
          <View style={styles.resultContainer}>
            <Text style={styles.resultText}>In {years} years, {amount} {currency} will be worth:</Text>
            <Text style={styles.futureValue}>{futureValue} {currency}</Text>
          </View>
        )}

        {chartData.length > 0 && (
          <LineChart
            data={{
              labels: Array.from({ length: chartData.length }, (_, i) => `${i + 1}`),
              datasets: [{ data: chartData.map(value => parseFloat(value)) }],
            }}
            width={width - 40}
            height={280}
            yAxisLabel="$"
            chartConfig={{
              backgroundColor: '#2E4F4F',
              backgroundGradientFrom: '#2E4F4F',
              backgroundGradientTo: '#A93226',
              decimalPlaces: 2,
              color: (opacity = 1) => `rgba(255, 215, 0, ${opacity})`, // Золотой цвет линии
              labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
              propsForLabels: { fontSize: 12 },
              propsForDots: { r: "6", strokeWidth: "2", stroke: "#FFD700" }, // Золотые точки
            }}
            bezier
            style={styles.chart}
          />
        )}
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
    flex: 1,
    padding: 15,
    alignItems: 'center',
  },
  header: {
    fontSize: 28,
    fontWeight: '700',
    color: '#FFD700', // Золотой цвет
    marginBottom: 25,
    textAlign: 'center',
    textTransform: 'uppercase',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)', // Полупрозрачный фон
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
    height: 50,
    color: '#FFD700',
    fontSize: 16,
  },
  pickerContainer: {
    width: '100%',
    backgroundColor: 'rgba(255, 255, 255, 0.1)', // Полупрозрачный фон
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 2,
    borderColor: '#FFD700', // Золотая обводка
  },
  picker: {
    height: 50,
    color: '#FFD700',
  },
  calculateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2E4F4F', // Тёмно-зелёный
    paddingVertical: 12,
    borderRadius: 12,
    width: '100%',
    marginBottom: 20,
    borderWidth: 2,
    borderColor: '#FFD700', // Золотая обводка
  },
  calculateButtonText: {
    color: '#FFD700',
    fontSize: 18,
    fontWeight: '600',
    marginLeft: 10,
  },
  resultContainer: {
    marginTop: 20,
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.3)', // Полупрозрачный фон
    padding: 15,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FFD700', // Золотая обводка
  },
  resultText: {
    fontSize: 16,
    color: '#FFFFFF',
    textAlign: 'center',
  },
  futureValue: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FFD700', // Золотой цвет
    marginTop: 5,
  },
  chart: {
    marginVertical: 20,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#FFD700', // Золотая обводка
    alignSelf: 'center',
  },
});

export default InflationCalculatorScreen;