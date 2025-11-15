
import { Stack } from "expo-router";
import React from "react";
import { AuthProvider } from "./AuthProvider";
import { TodoProvider } from "./TodoProvider";
import { UserProvider } from "./UserProvider";

export default function RootLayout() {
  return (
    <AuthProvider>
      <TodoProvider>
        <UserProvider>
          <Stack />
        </UserProvider>
      </TodoProvider>
    </AuthProvider>
  );
}
