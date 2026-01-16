// eslint-disable-next-line import/no-extraneous-dependencies
import { create } from 'zustand';
// eslint-disable-next-line import/no-extraneous-dependencies
import { createJSONStorage, persist } from 'zustand/middleware';
type GetUserInfoReturns = {
    userInfo: {
        id: string;
        name: string;
        avatar: string;
        idByOA?: string;
        isSensitive?: boolean;
        followedOA?: boolean;
    };
};

const mockProfile: GetUserInfoReturns['userInfo'] = {
    avatar: 'https://s120-ava-talk.zadn.vn/5/4/3/3/13/120/21bd430758c6ff0fb41041c21f061898.jpg',
    id: '6387044739791513066',
    idByOA: undefined,
    isSensitive: false,
    followedOA: false,
    name: 'Hoàng Thuận'
};

// const mockPhoneNumberZalo = '0909090906';
const mockPhoneNumberZalo = '0909090901';
// const mockPhoneNumberZalo = '0818181319';

interface Profile {
    phoneNumberZalo: string | null;
    userInfoZalo: GetUserInfoReturns['userInfo'] | null;
}

interface ProfileState {
    profile: Profile | null;
    addProfile: (newProfile: Profile) => void;
    updateProfile: (updatedFields: Partial<Profile>) => void;
    clearProfile: () => void;
}

export const useProfileStore = create<ProfileState>()(
    // persist(
    (set) => ({
        profile: {
            // phoneNumberZalo: null,
            userInfoZalo: null,
            phoneNumberZalo: mockPhoneNumberZalo
            // userInfoZalo: mockProfile
        },

        addProfile: (newProfile) => set({ profile: newProfile }),

        updateProfile: (updatedFields) => {
            return set((state) => ({
                profile: state.profile ? { ...state.profile, ...updatedFields } : null
            }));
        },

        clearProfile: () =>
            set({
                profile: {
                    phoneNumberZalo: null,
                    userInfoZalo: null
                }
            })
    })
    // {
    //   name: 'profile-storage', // key in localStorage
    //   storage: createJSONStorage(() => sessionStorage),
    // }
    // )
);
