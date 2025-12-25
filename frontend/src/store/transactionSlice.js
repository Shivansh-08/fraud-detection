import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  transactions: [], // Stores the list of transactions
  stats: {
    total: 0,
    fraud: 0,
    totalVolume: 0
  },
  isConnected: false
};

const transactionSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    setConnectionStatus: (state, action) => {
      state.isConnected = action.payload;
    },
    addTransaction: (state, action) => {
      const newTx = action.payload;
      
      // 1. Add new transaction to the TOP of the list
      state.transactions.unshift(newTx);
      
      // 2. Keep only last 50 items (Performance Optimization)
      if (state.transactions.length > 50) {
        state.transactions.pop();
      }

      // 3. Update Real-time Stats
      state.stats.total += 1;
      state.stats.totalVolume += newTx.amount;
      if (newTx.riskScore > 80) {
        state.stats.fraud += 1;
      }
    }
  }
});

export const { addTransaction, setConnectionStatus } = transactionSlice.actions;
export default transactionSlice.reducer;