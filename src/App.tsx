import Navbar from "./components/layout/Navbar";
import Sidebar from "./components/layout/Sidebar";
import CreatePollPage from "./pages/CreatePollPage";
import PollResultPage from "./pages/PollResultPage";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <div className="h-screen flex flex-col">
      <Navbar />

      {/* Main Layout */}
      <div className="flex flex-1 overflow-hidden">
          <Sidebar />
        <main className="flex-1 bg-gray-50 p-6 overflow-y-auto">
           <Routes>
            <Route path="/" element={<CreatePollPage />} />
            <Route path="/pollResultPage" element={<PollResultPage />} />
          </Routes>
        </main>

      </div>

    </div>
  );
}

export default App;