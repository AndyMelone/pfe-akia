import CommandeHistorique from "./_folders/_components/commandeHistorique";
import UserCard from "./_folders/_components/userCard";

export default function Page() {
  return (
    <div>
      <div className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <UserCard />
            <CommandeHistorique />
          </div>
        </div>
      </div>
    </div>
  );
}
