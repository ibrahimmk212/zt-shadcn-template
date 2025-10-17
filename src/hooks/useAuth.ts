/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api from "../services/api";
import { useUserStore } from "../store/userStore";

// REGISTER
export function useRegister() {
  const queryClient = useQueryClient();
  const setToken = useUserStore((s) => s.setToken);

  const mutation = useMutation({
    mutationFn: async (data: Record<string, any>) => {
      const res = await api.post("/auth/register", data);
      return res.data;
    },
    onSuccess: (data) => {
      if (data?.token) setToken(data.token);
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });

  return mutation;
}

// LOGIN
export function useLogin() {
  const queryClient = useQueryClient();
  const setToken = useUserStore((s) => s.setToken);

  const mutation = useMutation({
    mutationFn: async (data: Record<string, any>) => {
      const res = await api.post("/auth/login", data);
      return res.data;
    },
    onSuccess: (data) => {
      if (data?.token) setToken(data.token);
      queryClient.invalidateQueries({ queryKey: ["profile"] });
    },
  });

  return mutation;
}

// AUTO-LOGIN (GET PROFILE)
export function useProfile() {
  const { setUser } = useUserStore();

  return useQuery({
    queryKey: ["profile"],
    queryFn: async () => {
      const res = await api.get("/auth/profile");
      return res.data;
    },
    enabled: !!useUserStore.getState().token, // only run if token exists
    retry: false,
    staleTime: 1000 * 60 * 5, // cache for 5 min
    select: (data) => data.user,
    gcTime: 0,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
    refetchOnReconnect: false,
    meta: {
      onSuccess: (user: any) => {
        setUser(user);
      },
    },
  });
}
