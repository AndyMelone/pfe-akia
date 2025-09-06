import { sdk } from "@/lib/config";
import { FetchError } from "@medusajs/js-sdk";

export interface ApiErrorResponse {
  status: boolean;
  data: unknown | null;
  error: unknown;
  message: string;
}

export type CheckAuthResponse = {
  status: boolean;
  customer: string;
  alreadyExists: boolean;
};

export interface SignInOrSignUpResponse {
  status: boolean;
  data?: unknown;
  error?: unknown;
  message: string;
}

export const handleApiError = (
  error: unknown,
  defaultMessage: string
): ApiErrorResponse => {
  const fetchError = error as FetchError;
  let message = defaultMessage;

  if (fetchError.status) {
    switch (fetchError.status) {
      case 401:
        message = "Non autorisé : veuillez vérifier vos identifiants.";
        break;
      case 404:
        message = "Ressource introuvable.";
        break;
      case 500:
        message = "Erreur serveur : veuillez réessayer plus tard.";
        break;
      case 503:
        message = "Service temporairement indisponible. Veuillez réessayer.";
        break;
      default:
        message = `Erreur serveur (${fetchError.status}): ${
          fetchError.message || "Une erreur est survenue."
        }`;
    }
  } else if (fetchError.message.includes("Failed to fetch")) {
    message =
      "Impossible de se connecter au serveur. Vérifiez votre connexion Internet.";
  }

  return {
    status: false,
    data: null,
    error: fetchError,
    message,
  };
};

export const sendOtp = async ({
  number,
}: {
  number: string;
}): Promise<ApiErrorResponse> => {
  localStorage.removeItem("customer_token");
  if (!number) {
    return {
      data: null,
      error: "Number is required",
      status: false,
      message: "Numéro de téléphone requis.",
    };
  }

  try {
    const checkAuth: CheckAuthResponse = await sdk.client.fetch(
      `/store/check-auth?number=${encodeURIComponent(number)}`
    );

    if (!checkAuth || typeof checkAuth.status !== "boolean") {
      throw new Error("Réponse serveur inattendue.");
    }

    if (!checkAuth.status) {
      return {
        status: false,
        data: number,
        error: null,
        message: "Échec de l'envoi de l'OTP.",
      };
    }

    return {
      status: true,
      data: checkAuth,
      error: null,
      message: "Utilisateur vérifié avec succès.",
    };
  } catch (error) {
    return handleApiError(error, "Échec de la vérification de l'utilisateur.");
  }
};

export const resolveOtp = async ({
  otp,
  number,
}: {
  otp: string;
  number: string;
}): Promise<ApiErrorResponse> => {
  if (!otp) {
    return {
      data: null,
      error: "OTP is required",
      status: false,
      message: "Code OTP requis.",
    };
  }

  if (!number) {
    return {
      data: null,
      error: "Invalid user data",
      status: false,
      message: "Données utilisateur invalides.",
    };
  }

  try {
    const checkOtpResponse: CheckAuthResponse = await sdk.client.fetch(
      `/store/check-otp?otp=${encodeURIComponent(
        otp
      )}&number=${encodeURIComponent(number)}`
    );

    if (!checkOtpResponse || typeof checkOtpResponse.status !== "boolean") {
      throw new Error("Réponse serveur inattendue.");
    }

    if (checkOtpResponse.status) {
      return {
        status: true,
        data: checkOtpResponse,
        error: null,
        message: "OTP vérifié avec succès.",
      };
    }

    return {
      status: false,
      data: otp,
      error: null,
      message: "Code OTP invalide.",
    };
  } catch (error) {
    return handleApiError(error, "Échec de la vérification de l'OTP.");
  }
};

export async function login({ number }: { number: string }) {
  const email = `${number}@example.com`;

  try {
    const token = await sdk.auth.login("customer", "emailpass", {
      email,
      password: "supersecret",
    });

    if (typeof token !== "string") {
      console.log("Authentication requires additional steps", token);
      throw new Error("Authentication requires additional steps");
    }
    localStorage.setItem("customer_token", token);

    const { customer } = await sdk.store.customer.retrieve(
      {},
      {
        Authorization: `Bearer ${token}`,
      }
    );

    localStorage.setItem("customer", JSON.stringify(customer));
    return customer;
  } catch (error) {
    throw new Error(`Erreur lors de la connexion: ${error}`);
  }
}

export async function registerCustomer({ number }: { number: string }) {
  const email = `${number}@example.com`;
  const password = "supersecret";

  try {
    const token = await sdk.auth.register("customer", "emailpass", {
      email,
      password,
    });

    localStorage.setItem("customer_token", token);

    const { customer } = await sdk.store.customer.create(
      { email },
      {},
      { Authorization: `Bearer ${token}` }
    );

    localStorage.setItem("customer", JSON.stringify(customer));

    return {
      status: true,
      data: customer,
      error: null,
      message: "Inscription réussie.",
    };
  } catch (error) {
    if (
      (error as FetchError).statusText === "Unauthorized" &&
      (error as FetchError).message === "Identity with email already exists"
    ) {
      const loginResponse = await sdk.auth
        .login("customer", "emailpass", { email, password })
        .catch((e) => {
          throw new Error(`Erreur lors de la connexion: ${e}`);
        });
      if (!loginResponse || typeof loginResponse !== "string") {
        throw new Error(
          "L'authentification nécessite des actions supplémentaires."
        );
      }

      localStorage.setItem("customer_token", loginResponse);

      const { customer } = await sdk.store.customer.retrieve(
        {},
        { Authorization: `Bearer ${loginResponse}` }
      );
      localStorage.setItem("customer", JSON.stringify(customer));
      return {
        status: true,
        data: customer,
        error: null,
        message: "Connexion réussie.",
      };
    } else {
      throw new Error(`Erreur lors de la création du compte: ${error}`);
    }
  }
}

export const loginOrSignUp = async ({
  number,
  otp,
  customerAlreadyExists,
}: {
  number: string;
  otp: string;
  customerAlreadyExists: boolean;
}): Promise<SignInOrSignUpResponse> => {
  if (!number) {
    return {
      status: false,
      data: null,
      error: "Number is required",
      message: "Numéro de téléphone requis.",
    };
  }

  if (!otp) {
    return {
      status: false,
      data: null,
      error: "OTP is required",
      message: "Code OTP requis.",
    };
  }

  try {
    if (customerAlreadyExists) {
      const loginResponse = await login({ number });
      return {
        status: true,
        data: loginResponse,
        error: null,
        message: "Connexion réussie.",
      };
    } else {
      const registerResponse = await registerCustomer({ number });
      await login({ number });
      return {
        status: true,
        data: registerResponse,
        error: null,
        message: "Inscription réussie.",
      };
    }
  } catch (error) {
    return handleApiError(error, "Échec de la connexion ou de l'inscription.");
  }
};
