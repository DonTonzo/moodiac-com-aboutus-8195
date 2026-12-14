import { useMutation, useQuery } from '@tanstack/react-query';
import { orpc } from '../lib/api';

export function useContactToken() {
  return useQuery(orpc.leads.prepare.queryOptions({ staleTime: 300000, refetchOnWindowFocus: false }));
}
export function useSubmitLead() {
  return useMutation(orpc.leads.submit.mutationOptions());
}