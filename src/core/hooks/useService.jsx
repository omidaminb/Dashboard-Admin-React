import {
  useQuery,
  useMutation,
  useQueryClient,
  useInfiniteQuery,
} from "@tanstack/react-query";
import { itemConfig } from "../../helper/item-config";
import { useActiveItem } from "../../context/active-item-context/active-item-context";
import useToastMutation from "../../hooks/use-toast-mutation";
import { toastMessages } from "../../helper/toastMessages";
import { fetchCourseList } from "../serviceApi";

export const useCustomQuery = (queryKey, queryFn, options = {}) => {
  return useQuery({
    queryKey,
    queryFn,
    ...options,
  });
};

export const useCourseList = (page, pageSize, filters = {}, options = {}) => {
  return useCustomQuery(
    ["courses", page, pageSize, filters],
    () => fetchCourseList(page, pageSize, filters),
    options,
  );
};
export const useApiMutation = (mutationFn, options = {}) => {
  return useMutation({
    mutationFn,
    ...options,
  });
};

export const useInfiniteCourseList = (pageSize, filters = {}, options = {}) => {
  return useInfiniteQuery({
    queryKey: ["courses", "infinite", pageSize, filters],
    queryFn: ({ pageParam = 1 }) =>
      fetchCourseList(pageParam, pageSize, filters),
    getNextPageParam: (lastPage) => {
      if (lastPage.page < lastPage.totalPages) {
        return lastPage.page + 1;
      }
      return undefined;
    },
    ...options,
  });
};

export const useActiveItemMutation = (options = {}) => {
  const queryClient = useQueryClient();
  const { selectedItem, clearItem } = useActiveItem();

  const { showPending, showSuccess, showError } = useToastMutation({
    pendingText:
      toastMessages[selectedItem.type]?.[selectedItem.action]?.pending,
    successText:
      toastMessages[selectedItem.type]?.[selectedItem.action]?.success,
    customOptions: {
      style: {
        fontWeight: "bold",
        borderRadius: "8px",
      },
    },
  });

  const config = itemConfig[selectedItem.type]?.[selectedItem.action];

  return useMutation({
    mutationFn: (data) => {
      return config?.mutationFn(data);
    },
    onMutate: () => {
      (showPending(), options.onMutate?.());
    },
    onSuccess: () => {
      (showSuccess(), clearItem());
      (queryClient.invalidateQueries({ queryKey: config?.queryKey }),
        options.onSuccess?.());
    },
    onError: (error) => {
      if (error?.status === 400) {
        showError(error?.message);
      } else {
        showError("خطایی رخ داده است");
      }
      options.onError?.(error);
    },
  }); // get config based on selected item
};
