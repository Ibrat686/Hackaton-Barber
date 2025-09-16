import React from 'react'
import { Outlet } from 'react-router-dom'

const App = () => {
  return (
    <div>
      <header>

      </header>
      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default App