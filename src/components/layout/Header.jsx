import React from 'react'

function Header() {
  return (
    <header className='bg-surface shadow-sm border-b border-gray-200 px-6 py-4 flex justify-between items-center'>
        <h1 className='text-2xl font-bold text-primary'>Task Manager</h1>
        <div className="flex items-center gap-4">
            <span className="text-text-muted">
                Admin
            </span>
            <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold">
              A
            </div>
        </div>
    </header>
  )
}

export default Header