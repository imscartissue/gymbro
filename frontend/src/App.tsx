import Navbar from "./components/Navbar";
import LeftSidebar from "./components/left/LeftSidebar";
import MiddleFeed from "./components/middle/MiddleFeed";
import RightSidebar from "./components/right/RightSidebar";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex flex-1 p-4">
        <div className="w-1/5">
          <LeftSidebar />
        </div>

        <MiddleFeed />

        <div className="w-1/5">
          <RightSidebar />
        </div>
      </main>
    </div>
  );
}

export default App;
