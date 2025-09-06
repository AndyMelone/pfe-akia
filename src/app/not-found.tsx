import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-4 py-12 text-center bg-background">
      <h1 className="text-9xl font-bold tracking-tight text-gray-900 dark:text-gray-50">
        404
      </h1>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-50 sm:text-5xl">
        Page Introuvable
      </h2>
      <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-md">
        Nous sommes désolés, la page que vous recherchez n'a pas pu être
        trouvée. <br /> Elle a peut-être été déplacée ou supprimée.
      </p>
      <div className="mt-8">
        <Button asChild className="px-8 py-3 text-lg">
          <Link href="/">Retour à la page d'accueil</Link>
        </Button>
      </div>
    </div>
  );
}
