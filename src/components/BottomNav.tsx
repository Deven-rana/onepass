import Link from "next/link";

export default function BottomNav({ active }: { active: "home" | "explore" | "profile" }) {
  const Item = (href: string, label: string, key: typeof active) => {
    const on = active === key;
    return (
      <Link
        href={href}
        className={`flex-1 text-center py-3 ${on ? "text-[#00C2C7] font-semibold" : "text-gray-500"}`}
      >
        {label}
      </Link>
    );
  };

  return (
    <nav className="fixed bottom-0 left-0 right-0 border-t border-[#EAEAEA] bg-white">
      <div className="mx-auto max-w-md flex">
        {Item("/", "Home", "home")}
        {Item("/explore", "Explore", "explore")}
        {Item("/profile", "Profile", "profile")}
      </div>
    </nav>
  );
}
