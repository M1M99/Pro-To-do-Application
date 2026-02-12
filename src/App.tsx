import { Toaster } from "react-hot-toast";
import AddTaskModal from "./components/AddTaskModal";
import Column from "./components/Column";
import { useTaskStore } from "./store/useTaskStore";

function App() {
  const { openModal } = useTaskStore();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#242424] text-gray-900 dark:text-white p-8 transition-colors duration-200">
      <Toaster position="top-center" /> 
      <div className="max-w-7xl mx-auto">
        <header className="mb-10 flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <h1 className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent pb-1">
              🚀 Pro Task Manager
            </h1>
            <p className="text-gray-500 mt-2 font-medium">İşlərini professional şəkildə idarə et.</p>
          </div>
          
          <button 
            onClick={openModal}
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg hover:shadow-xl transition-all active:scale-95"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
            </svg>
            Yeni Task
          </button>
        </header>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          <Column title="Görüləcək" status="TODO" />
          <Column title="Prosesdə" status="IN_PROGRESS" />
          <Column title="Hazır" status="DONE" />
        </div>
      </div>

      <AddTaskModal />
    </div>
  );
}

export default App;
