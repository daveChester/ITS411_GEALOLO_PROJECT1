// app/UserProvider.tsx
import React, {
  createContext,
  useContext,
  useState,
} from "react";

type UserContextValue = {
  name: string;
  role: string;
  setName: (name: string) => void;
  setRole: (role: string) => void;
};

const UserContext = createContext<UserContextValue | undefined>(undefined);

export const UserProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  // 👇 Initial data you want to share across pages
  const [name, setName] = useState("Vibe Coder");
  const [role, setRole] = useState("Student Developer");

  const value: UserContextValue = {
    name,
    role,
    setName,
    setRole,
  };

  return (
    <UserContext.Provider value={value}>{children}</UserContext.Provider>
  );
};

// 🔹 Hook to use the data in any page/component
export const useUser = () => {
  const ctx = useContext(UserContext);
  if (!ctx) {
    throw new Error("useUser must be used inside a UserProvider");
  }
  return ctx;
};
