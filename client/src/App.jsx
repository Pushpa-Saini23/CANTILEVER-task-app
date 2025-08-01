import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import layout from './components/layout'
import HomePage from './pages/HomePage'
import TaskListPages from './pages/TaskListPages'
import ShowTask from './pages/ShowTask'
 
const App = () => {
  return (
     <BrowserRouter>
     <Routes>
      <Route path = '/' element={<Layout/>}> 
      <Route index element= {<HomePage/>} />
      <Route path='/tasklist' element={<TaskListPages/>}/>
      <Route path='/show-task/:taskid' element={<ShowTask/>}/>
      </Route>
     </Routes>
     </BrowserRouter>
  )
}

export default App