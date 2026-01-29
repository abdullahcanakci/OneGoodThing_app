import Purchases, { type CustomerInfo } from 'react-native-purchases';
import { create } from 'zustand';

interface ProductState {
  isEnabled: boolean
}

interface ProductStore extends ProductState {
  initialize: () => Promise<void>
  restore: () => Promise<void>
}

const hasActiveEntitlement = (customerInfo: CustomerInfo) =>
  customerInfo.entitlements.active['care'] !== undefined;

export const useProductStore = create<ProductStore>((set) => ({
  isEnabled: false,


  initialize: async () => {
    try {
      const customerInfo = await Purchases.getCustomerInfo();
      console.log(customerInfo)
      set({ isEnabled: hasActiveEntitlement(customerInfo) });

      Purchases.addCustomerInfoUpdateListener((info) => {
        set({ isEnabled: hasActiveEntitlement(info) });
      });
    } catch (e) {
      console.log(e);
    }
  },

  restore: async () => {
    try {
      const customerInfo = await Purchases.restorePurchases();
      set({ isEnabled: hasActiveEntitlement(customerInfo) });
    } catch (e) {
      console.log(e);
    }
  }
}))