import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";

export function useProducts(companyId?: string) {
  return useQuery({
    queryKey: ['/api/products', companyId],
    enabled: !!companyId,
  });
}

export function useWarehouses(companyId?: string) {
  return useQuery({
    queryKey: ['/api/warehouses', companyId],
    enabled: !!companyId,
  });
}

export function useInventoryMovements(companyId?: string) {
  return useQuery({
    queryKey: ['/api/inventory/movements', companyId],
    enabled: !!companyId,
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (productData: any) => {
      const response = await apiRequest('POST', '/api/products', productData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
    },
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async ({ id, ...productData }: any) => {
      const response = await apiRequest('PUT', `/api/products/${id}`, productData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
    },
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (productId: string) => {
      const response = await apiRequest('DELETE', `/api/products/${productId}`);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
    },
  });
}

export function useCreateInventoryMovement() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (movementData: any) => {
      const response = await apiRequest('POST', '/api/inventory/movements', movementData);
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/inventory/movements'] });
      queryClient.invalidateQueries({ queryKey: ['/api/products'] });
    },
  });
}
