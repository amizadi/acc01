import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

interface ReportParams {
  type: 'balance_sheet' | 'income_statement' | 'trial_balance' | 'cash_flow';
  companyId: string;
  startDate?: string;
  endDate?: string;
  fiscalYearId?: string;
}

export function useFinancialReport(params: ReportParams) {
  return useQuery({
    queryKey: ['/api/reports', params.type, params],
    enabled: !!params.companyId,
  });
}

export function useTrialBalance(companyId: string, fiscalYearId?: string) {
  return useQuery({
    queryKey: ['/api/reports/trial-balance', companyId, fiscalYearId],
    enabled: !!companyId,
  });
}

export function useBalanceSheet(companyId: string, date?: string) {
  return useQuery({
    queryKey: ['/api/reports/balance-sheet', companyId, date],
    enabled: !!companyId,
  });
}

export function useIncomeStatement(companyId: string, startDate?: string, endDate?: string) {
  return useQuery({
    queryKey: ['/api/reports/income-statement', companyId, startDate, endDate],
    enabled: !!companyId,
  });
}

export function useCashFlowStatement(companyId: string, startDate?: string, endDate?: string) {
  return useQuery({
    queryKey: ['/api/reports/cash-flow', companyId, startDate, endDate],
    enabled: !!companyId,
  });
}

export function useGenerateReport() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (reportParams: ReportParams) => {
      const response = await apiRequest('POST', '/api/reports/generate', reportParams);
      return response.json();
    },
    onSuccess: (data, variables) => {
      queryClient.invalidateQueries({ 
        queryKey: ['/api/reports', variables.type] 
      });
    },
  });
}

export function useExportReport() {
  return useMutation({
    mutationFn: async ({ reportId, format }: { reportId: string, format: 'pdf' | 'excel' }) => {
      const response = await apiRequest('POST', `/api/reports/${reportId}/export`, { format });
      return response.blob();
    },
  });
}
