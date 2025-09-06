import {
  type ApiErrorResponse,
  handleApiError,
  login,
  registerCustomer,
  resolveOtp,
  sendOtp,
  type SignInOrSignUpResponse,
} from "@/data/auth";
import { sdk } from "@/lib/config";
import type { HttpTypes } from "@medusajs/types";
import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthState {
  user: HttpTypes.StoreCustomer | null;
  token: string | null;
  isLoading: boolean;
  _hasHydrated: boolean;
  setLoading: (loading: boolean) => void;
  loginOrSignUp: (args: {
    number: string;
    customerAlreadyExists: boolean;
    otp?: string;
  }) => Promise<SignInOrSignUpResponse>;
  logout: () => Promise<void>;
  refresh: () => Promise<void>;
  updateUser: (data: Partial<HttpTypes.StoreUpdateCustomer>) => Promise<void>;
  sendOtp: (number: string) => Promise<ApiErrorResponse>;
  setHasHydrated: (state: boolean) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      isLoading: false,
      _hasHydrated: false,
      setLoading: (loading) => set({ isLoading: loading }),
      setHasHydrated: (state) => {
        set({ _hasHydrated: state });
      },
      refresh: async () => {
        set({ isLoading: true });
        try {
          await sdk.auth.refresh();
          const { customer } = await sdk.store.customer.retrieve();
          set({ user: customer });
        } catch (error) {
          console.error("Refresh failed:", error);
          set({ user: null, token: null });
        } finally {
          set({ isLoading: false });
        }
      },
      logout: async () => {
        set({ isLoading: true });
        try {
          await sdk.auth.logout();
        } catch (error) {
          console.error("Logout failed:", error);
        } finally {
          set({ user: null, token: null, isLoading: false });
        }
      },
      updateUser: async (data) => {
        const token = get().token;
        if (!token) throw new Error("No token found");
        set({ isLoading: true });
        try {
          const { customer } = await sdk.store.customer.update(data);
          set({ user: customer });
        } catch (error) {
          console.error("Update failed:", error);
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },
      loginOrSignUp: async ({ number, customerAlreadyExists, otp }) => {
        if (!number) {
          return {
            status: false,
            data: null,
            error: "Number is required",
            message: "Numéro de téléphone requis.",
          };
        }
        set({ isLoading: true });
        try {
          const { status } = await resolveOtp({ otp: otp || "", number });
          if (!status) {
            return {
              status: false,
              data: null,
              error: "OTP resolution failed",
              message: "Échec de la résolution de l'OTP.",
            };
          }
          let resCustomer;
          if (customerAlreadyExists) {
            resCustomer = await login({ number });
          } else {
            const res = await registerCustomer({ number });
            resCustomer = res.data;
          }
          const token = localStorage.getItem("customer_token");
          set({ user: resCustomer, token });
          return {
            status: true,
            data: resCustomer,
            error: null,
            message: customerAlreadyExists
              ? "Connexion réussie."
              : "Inscription réussie.",
          };
        } catch (error) {
          return handleApiError(
            error,
            "Échec de la connexion ou de l'inscription."
          );
        } finally {
          set({ isLoading: false });
        }
      },
      sendOtp: async (number) => {
        if (!number) {
          throw new Error("Number is required");
        }
        set({ isLoading: true });
        try {
          const res = await sendOtp({ number });
          if (!res.status) {
            throw new Error(res.message || "Failed to send OTP");
          }
          localStorage.setItem("phone", number);
          return res;
        } catch (error) {
          console.error("Send OTP failed:", error);
          throw error;
        } finally {
          set({ isLoading: false });
        }
      },
    }),
    {
      name: "customer-storage",
      partialize: (state) => ({
        user: state.user,
        token: state.token,
      }),

      onRehydrateStorage: () => (state) => {
        state?.setHasHydrated(true);
      },
    }
  )
);

export default useAuthStore;
