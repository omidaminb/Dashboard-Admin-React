import { useQuery, useMutation } from "@tanstack/react-query";

export const useCustomQuery = (queryKey, queryFn, options = {}) => {
  return useQuery({
    queryKey,
    queryFn,
    ...options,
  });
};

export const useCustomMutation = (mutationFn, options = {}) => {
  return useMutation({
    mutationFn,
    ...options,
  });
};
