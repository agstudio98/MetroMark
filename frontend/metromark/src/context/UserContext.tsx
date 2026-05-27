import React, { createContext, useState, useContext, ReactNode } from 'react';

export interface PaymentMethod {
  _id?: string;
  type: string;
  lastFour: string;
  expiryDate: string;
  cardHolder: string;
}

export interface UserData {
  _id: string;
  name: string;
  email: string;
  profileImage?: string;
  address: {
    street: string;
    city: string;
    zipCode: string;
    country: string;
  };
  paymentMethods: PaymentMethod[];
}

interface UserContextType {
  isLoggedIn: boolean;
  userData: UserData | null;
  login: (data: UserData) => void;
  logout: () => void;
  updateUserData: (data: UserData) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userData, setUserData] = useState<UserData | null>(null);

  const login = (data: UserData) => {
    setIsLoggedIn(true);
    setUserData(data);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setUserData(null);
  };

  const updateUserData = (data: UserData) => {
    setUserData(data);
  };

  return (
    <UserContext.Provider value={{ isLoggedIn, userData, login, logout, updateUserData }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
