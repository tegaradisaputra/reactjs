import TaskCard from "./components/common/TaskCard";
import Header from "./components/layout/Header";
import Sidebar from "./components/layout/Sidebar";

export default function App() {
  return (
    <>
      <div className="flex min-h-screen">
        <Sidebar/>
        <div className="flex-1 flex-col">
          <Header/>

          <main className="p-8">

            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Daftar Tugas</h2>
              <button className="bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-lg font-medium transition-colors cursor-pointer">+ Tambah Tugas</button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <TaskCard/>
              <TaskCard/>
              <TaskCard/>
              <TaskCard/>
              <TaskCard/>
              <TaskCard/>
            </div>
          </main>
        </div>
      </div>
    </>
  )
}
