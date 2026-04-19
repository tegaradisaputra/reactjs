function TaskCard() {
  return (
    <div className="bg-surface p-5 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">

        <div className="flex justify-between items-start mb-3">
          <h3 className="font-semibold text-lg text-text-main">Belajar React JS</h3>
          <span className="px-2 py-1 bg-warning/10 text-warning text-xs font-bold rounded-full">In Progress</span>
        </div>
        <p className="text-text-muted text-sm mb-4">
          Pelajari cara membuat komponen, state,  dan props di React.
        </p>
        <div className="flex justify-between items-center text-xs text-text-muted">
          <span>Deadline: 20 April 2026</span>
          <span className="font-medium text-danger">High Priority</span>
        </div>
    </div>
  )
}

export default TaskCard