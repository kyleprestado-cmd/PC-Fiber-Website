import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useBalanceStore = create(
  persist(
    (set) => ({
      storedAccountNumber: null,
   
      setStoredAccountNumber: (number) =>
        set({ storedAccountNumber: number }),
    }),
    {
      name: "balance-storage", 
    }
  )
);