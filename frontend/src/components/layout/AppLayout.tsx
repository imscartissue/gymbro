// frontend/src/components/layout/AppLayout.tsx
import Navbar from "../Navbar"; // top-level file you already have
import LeftSidebar from "../left/LeftSidebar";
import RightSidebar from "../right/RightSidebar";
import { Outlet } from "react-router-dom";

/**
 * Layout decisions:
 * - Navbar is fixed at top (h-16)
 * - Left & Right sidebars are fixed below the navbar (top-16)
 * - Middle feed is the only scrollable area
 *
 * NOTE: make sure your Navbar has height 4rem (h-16) so top offsets match.
 */

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar: fixed on top */}
      <div className="fixed top-0 left-0 right-0 z-50">
        <Navbar />
      </div>

      {/* Main area below navbar */}
      <div className="pt-16"> {/* reserve space for fixed navbar (h-16) */}
        {/* Left sidebar (fixed) */}
        <aside
          className="hidden lg:block fixed top-16 left-0 h-[calc(100vh-4rem)] overflow-auto bg-gray-50 border-r border-gray-200 w-64 p-4"
          aria-hidden={false}
        >
          <LeftSidebar />
        </aside>

        {/* Right sidebar (fixed) */}
        <aside
          className="hidden xl:block fixed top-16 right-0 h-[calc(100vh-4rem)] overflow-auto bg-gray-50 border-l border-gray-200 w-72 p-4"
          aria-hidden={false}
        >
          <RightSidebar />
        </aside>

        {/* Middle content area (scrollable) */}
        <main
          className="mx-auto p-6"
          style={{
            // push content away from fixed sidebars
            marginLeft: "16rem", // w-64
            marginRight: "18rem", // w-72
            minHeight: "calc(100vh - 4rem)",
            overflowY: "auto",
          }}
        >
          {/* The fed pages go here */}
          <Outlet />
        </main>
      </div>
    </div>
  );
}
