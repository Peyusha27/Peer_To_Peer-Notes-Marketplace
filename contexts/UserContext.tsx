"use client";

import React, { createContext, useContext, useState } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  walletBalance: number;
  uploadedNotes: string[]; // Note IDs
  purchasedNotes: string[]; // Note IDs
}

interface NoteData {
  title: string;
  subject: string;
  description: string;
  tags: string[];
  price: number;
}

interface UserContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateWallet: (amount: number) => void;
  addUploadedNote: (noteId: string) => void;
  addPurchasedNote: (noteId: string) => void;
  uploadNote: (noteData: NoteData) => string;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Mock login function
  const login = async (email: string, password: string) => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    // Mock user data
    setUser({
      id: "user-1",
      name: "John Doe",
      email: email,
      avatar: "JD",
      walletBalance: 1500,
      uploadedNotes: ["1", "2"],
      purchasedNotes: ["3", "4"],
    });
  };

  // Mock Google login
  const loginWithGoogle = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    setUser({
      id: "user-google-1",
      name: "Google User",
      email: "user@gmail.com",
      avatar: "GU",
      walletBalance: 2000,
      uploadedNotes: [],
      purchasedNotes: [],
    });
  };

  // Mock signup function
  const signup = async (name: string, email: string, password: string) => {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    setUser({
      id: "user-new-1",
      name: name,
      email: email,
      avatar: name.substring(0, 2).toUpperCase(),
      walletBalance: 0,
      uploadedNotes: [],
      purchasedNotes: [],
    });
  };

  const logout = () => {
    setUser(null);
  };

  const updateWallet = (amount: number) => {
    if (user) {
      setUser({ ...user, walletBalance: user.walletBalance + amount });
    }
  };

  const addUploadedNote = (noteId: string) => {
    if (user) {
      setUser({
        ...user,
        uploadedNotes: [...user.uploadedNotes, noteId],
      });
    }
  };

  const addPurchasedNote = (noteId: string) => {
    if (user) {
      setUser({
        ...user,
        purchasedNotes: [...user.purchasedNotes, noteId],
      });
    }
  };

  const uploadNote = (noteData: NoteData): string => {
    const newNoteId = `user-note-${Date.now()}`;
    if (user) {
      setUser({
        ...user,
        uploadedNotes: [...user.uploadedNotes, newNoteId],
      });
    }
    return newNoteId;
  };

  return (
    <UserContext.Provider
      value={{
        user,
        login,
        loginWithGoogle,
        signup,
        logout,
        updateWallet,
        addUploadedNote,
        addPurchasedNote,
        uploadNote,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
}
