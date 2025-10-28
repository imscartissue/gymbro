import { Home, Users, BarChart, Bookmark } from "lucide-react";
import { useNavigate } from "react-router-dom";

const NavMenu = () => {
  const navigate = useNavigate();

  const menuItems = [
    { id: 1, label: "Post", icon: <Home className="w-5 h-5" />, path: "/" },
    { id: 2, label: "Find Bros", icon: <Users className="w-5 h-5" />, path: "/find-bros" },
    { id: 3, label: "Profile Analytics", icon: <BarChart className="w-5 h-5" />, path: "/profile-analytics" },
    { id: 4, label: "Saved", icon: <Bookmark className="w-5 h-5" />, path: "/saved" },
  ];

  return (
    <div className="bg-gray-100 rounded-xl p-4 shadow-sm">
      <ul className="flex flex-col gap-3">
        {menuItems.map((item) => (
          <li
            key={item.id}
            onClick={() => navigate(item.path)} // ✅ navigate without page reload
            className="flex items-center gap-3 hover:bg-gray-200 rounded-md px-3 py-2 cursor-pointer transition"
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NavMenu;
