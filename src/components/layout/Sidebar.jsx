export default function Sidebar() {
  return (
    <aside className="w-64 bg-surface border-r border-gray-200 p-6 flex flex-col gap-4 min-h-screen">
      <nav className="flex flex-col gap-2">
        <a href="#" className="bg-primary text-white px-4 py-2 rounded-lg font-medium">
          Dashboard
        </a>
        <a href="" className="text-text-muted hover:bg-gray-100 px-4 py-2 rounded-lg font-medium transition-colors">
          Tasks
        </a>
        <a href="" className="text-text-muted hover:bg-gray-100 px-4 py-2 rounded-lg font-medium transition-colors">
          Settings
        </a>
      </nav>
    </aside>
  )
}
