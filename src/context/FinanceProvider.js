import React, { createContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export const FinanceContext = createContext();

const FinanceProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]); 
  const [goals, setGoals] = useState([]); 

  useEffect(() => {
    const loadData = async () => {
      try {
        const storedTransactions = await AsyncStorage.getItem('transactions');
        const storedGoals = await AsyncStorage.getItem('goals');

        if (storedTransactions) setTransactions(JSON.parse(storedTransactions));
        if (storedGoals) setGoals(JSON.parse(storedGoals));
      } catch (error) {
        console.error('Error loading data:', error);
      }
    };

    loadData();
  }, []);

  const addTransaction = async (transaction) => {
    try {
      const newTransaction = { ...transaction, id: Date.now() }; 
      const updatedTransactions = [...transactions, newTransaction];

      setTransactions(updatedTransactions);
      await AsyncStorage.setItem('transactions', JSON.stringify(updatedTransactions));
    } catch (error) {
      console.error('Error saving transaction:', error);
    }
  };

  const addGoal = async (goal) => {
    try {
      const newGoal = { ...goal, id: Date.now() };
      const updatedGoals = [...goals, newGoal];

      setGoals(updatedGoals);
      await AsyncStorage.setItem('goals', JSON.stringify(updatedGoals));
    } catch (error) {
      console.error('Error saving goal:', error);
    }
  };

  const getTransactions = () => transactions;

  const getGoals = () => goals;

  return (
    <FinanceContext.Provider
      value={{
        transactions,
        goals,
        addTransaction,
        addGoal,
        getTransactions,
        getGoals,
      }}
    >
      {children}
    </FinanceContext.Provider>
  );
};

export default FinanceProvider;
