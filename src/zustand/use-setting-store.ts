// eslint-disable-next-line import/no-extraneous-dependencies
import { create } from 'zustand';

interface Setting {
    'scope.userInfo': boolean;
    'scope.userLocation': boolean;
    'scope.userPhonenumber': boolean;
    'scope.camera': boolean;
    'scope.micro': boolean;
}

interface SettingState {
    authSetting: Setting;
    addSetting: (newSetting: Setting) => void;
    updateSetting: (updatedFields: Partial<Setting>) => void;
    clearSetting: () => void;
}

const initialSetting: Setting = {
    'scope.userInfo': false,
    'scope.userLocation': false,
    'scope.userPhonenumber': false,
    'scope.camera': false,
    'scope.micro': false
};

const mockSetting: Setting = {
    'scope.userInfo': true,
    'scope.userLocation': true,
    'scope.userPhonenumber': true,
    'scope.camera': true,
    'scope.micro': true
};

export const useSettingStore = create<SettingState>()((set) => ({
    // authSetting: mockSetting,
    authSetting: initialSetting,

    addSetting: (newSetting) => set({ authSetting: newSetting }),

    updateSetting: (updatedFields) => {
        return set((state) => ({
            authSetting: { ...state.authSetting, ...updatedFields }
        }));
    },

    clearSetting: () => set({ authSetting: initialSetting })
}));
