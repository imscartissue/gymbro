import { Bell, MessageSquare, Dumbbell } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="bg-white shadow p-4 flex items-center justify-between h-16 px-4">
      {/* Left Section */}
      <div className="flex items-center gap-4">
        {/* Logo */}
        <div className="flex items-center gap-2 text-xl font-bold">
          <Dumbbell className="text-red-500" />
          <span>GymBros</span>
        </div>

        {/* Search */}
        <input
          type="text"
          placeholder="Search"
          className="px-3 py-2 rounded-lg bg-gray-100 focus:outline-none focus:ring-2 focus:ring-red-400"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        <Bell className="text-gray-600 cursor-pointer hover:text-red-500 transition" />
        <MessageSquare className="text-gray-600 cursor-pointer hover:text-red-500 transition" />
      </div>
    </nav>
  );
};

export default Navbar;
