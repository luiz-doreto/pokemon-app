import { client } from "@/services/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <QueryClientProvider client={client}>
      <Stack />
    </QueryClientProvider>
    );
}
