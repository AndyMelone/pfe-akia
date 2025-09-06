import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-12 bg-background text-center">
      <Loader2 className="h-12 w-12 animate-spin text-gray-700 dark:text-gray-300" />
      <p className="mt-6 text-xl font-medium text-gray-800 dark:text-gray-200">
        Préparation de votre expérience...
      </p>
      <p className="mt-2 text-md text-gray-600 dark:text-gray-400">
        Veuillez patienter un instant.
      </p>
    </div>
  );
}
