import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { Dimensions } from 'react-native';
import Header from '../components/Header';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Ionicons';

const screenWidth = Dimensions.get('window').width;

const InvestmentsDetailedScreen = ({ route }) => {
  const { investment } = route.params;

  const years = Array.from({ length: investment.years + 1 }, (_, i) => i);
  const projectedGrowth = years.map(
    (year) => investment.amount * Math.pow(1 + investment.interestRate / 100, year)
  );
  const totalGrowth = projectedGrowth[projectedGrowth.length - 1];

  return (
    <LinearGradient
      colors={['#1A3C34', '#A93226', '#1A3C34']} // Зелено-красный градиент
      style={styles.gradient}
    >
      <Header title="Investment Details" />
      <ScrollView style={styles.container}>
        <Text style={styles.title}>{investment.investment}</Text>

        <View style={styles.infoContainer}>
          <Icon name="business-outline" size={22} color="#FFD700" style={styles.icon} />
          <Text style={styles.info}>Investment Type: {investment.investment}</Text>
        </View>

        <View style={styles.infoContainer}>
          <Icon name="cash-outline" size={22} color="#FFD700" style={styles.icon} />
          <Text style={styles.info}>Initial Amount: ${investment.amount.toFixed(2)}</Text>
        </View>

        <View style={styles.infoContainer}>
          <Icon name="stats-chart-outline" size={22} color="#FFD700" style={styles.icon} />
          <Text style={styles.info}>Annual Interest Rate: {investment.interestRate}%</Text>
        </View>

        <View style={styles.infoContainer}>
          <Icon name="hourglass-outline" size={22} color="#FFD700" style={styles.icon} />
          <Text style={styles.info}>Investment Duration: {investment.years} years</Text>
        </View>

        <View style={styles.infoContainer}>
          <Icon name="trending-up-outline" size={22} color="#FFD700" style={styles.icon} />
          <Text style={styles.info}>Projected Growth: ${totalGrowth.toFixed(2)}</Text>
        </View>

        <Text style={styles.chartTitle}>Projected Growth Over Time</Text>
        <LineChart
          data={{
            labels: years.map((year) => year.toString()),
            datasets: [{ data: projectedGrowth }],
          }}
          width={screenWidth - 40}
          height={250}
          yAxisLabel="$"
          chartConfig={{
            backgroundColor: '#2E4F4F',
            backgroundGradientFrom: '#2E4F4F',
            backgroundGradientTo: '#A93226',
            decimalPlaces: 2,
            color: (opacity = 1) => `rgba(255, 215, 0, ${opacity})`, // Золотой цвет линии
            labelColor: (opacity = 1) => `rgba(255, 255, 255, ${opacity})`,
            style: { borderRadius: 20 },
            propsForDots: { r: '6', strokeWidth: '2', stroke: '#FFD700' }, // Золотые точки
          }}
          bezier
          style={styles.chart}
        />
      </ScrollView>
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
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#FFD700', // Золотой цвет
    textAlign: 'center',
    marginVertical: 15,
    textTransform: 'uppercase',
  },
  infoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.1)', // Полупрозрачный фон
    padding: 12,
    borderRadius: 12,
    marginVertical: 8,
    borderWidth: 2,
    borderColor: '#FFD700', // Золотая обводка
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
  },
  icon: {
    marginRight: 12,
  },
  info: {
    fontSize: 16,
    color: '#FFFFFF',
    flex: 1,
  },
  chartTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#FFD700', // Золотой цвет
    textAlign: 'center',
    marginVertical: 15,
  },
  chart: {
    marginVertical: 20,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#FFD700', // Золотая обводка
    alignSelf: 'center',
  },
});

export default InvestmentsDetailedScreen;