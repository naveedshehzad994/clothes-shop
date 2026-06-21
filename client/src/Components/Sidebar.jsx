import { Link } from "react-router-dom";

const navItems = [
  {
    id: "add",
    label: "Add Items",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="10" />
        <path strokeLinecap="round" d="M12 8v8M8 12h8" />
      </svg>
    ),
  },
  {
    id: "list",
    label: "List Items",
    icon: (
      <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path strokeLinecap="round" d="M7 9h10M7 13h6" />
      </svg>
    ),
  },
  
];

 function Sidebar({ active, setActive }) {
  return (
    <aside className="w-56 bg-white border-r border-gray-100 min-h-full pt-4 flex-shrink-0">
      <nav className="flex flex-col gap-1 px-3">
        {navItems.map((item) => (
          <Link
            key={item.id}
            onClick={() => setActive(item.id)}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-150 text-left
              ${
                active === item.id
                  ? "bg-pink-50 text-pink-600 border border-pink-200"
                  : "text-gray-600 hover:bg-gray-50 hover:text-gray-900 border border-transparent"
              }`}
           to={item.id}>
            <span className={active === item.id ? "text-pink-500" : "text-gray-400"}>
              {item.icon}
            </span>
            {item.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
export default Sidebar