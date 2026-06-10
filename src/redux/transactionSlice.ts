import type{ Transaction } from "../types/transaction";
import {createSlice, type PayloadAction } from '@reduxjs/toolkit'

interface TransactionState {
  transactions: Transaction[];
}

const storedTransactions = localStorage.getItem(
  "transactions"
);

const initialState:TransactionState={
    transactions: storedTransactions
    ? JSON.parse(storedTransactions)
    : [],
}



const transactionSlice=createSlice({
    name:'transaction',
    initialState,
    reducers:{
        
        addTransaction:(state,action:PayloadAction<Transaction>)=>{
            state.transactions.push(action.payload)
            localStorage.setItem(
    "transactions",
    JSON.stringify(state.transactions)
  );

        },

        deleteTransaction:(state,action:PayloadAction<number>)=>{
            state.transactions = state.transactions.filter((item)=>item.id!==action.payload)
        }
        
        

    }
    
})



export const { addTransaction,deleteTransaction } = transactionSlice.actions;

export default transactionSlice.reducer;