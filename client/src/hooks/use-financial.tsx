import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface FinancialMetrics {
  totalRevenue: number;
  totalExpenses: number;
  cashBalance: number;
  pendingInvoices: number;
}

export function useFinancialMetrics() {
  return useQuery<FinancialMetrics>({
    queryKey: ['/api/dashboard/metrics'],
  });
}

export function useRecentTransactions() {
  return useQuery({
    queryKey: ['/api/dashboard/transactions'],
  });
}

export function useAccountBalances() {
  return useQuery({
    queryKey: ['/api/dashboard/balances'],
  });
}

export function useCreateTransaction() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (transactionData: any) => {
      const response = await apiRequest('POST', '/api/transactions', transactionData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard/transactions'] });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard/metrics'] });
    },
  });
}
