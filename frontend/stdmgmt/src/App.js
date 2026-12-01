import React from 'react';
import './css/App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import StudentPage from './pages/StudentPage'
import AddStudentPage from './pages/AddStudentPage'
import EditStudentPage from './pages/EditStudentPage'
function App() {
  return (
    <div className="App">
        <BrowserRouter>
              <Routes>
                  <Route path='*' element={<StudentPage/>}/>
                  <Route path='/students' element={<StudentPage/>}/>
                  
                  <Route path='/add' element={<AddStudentPage/>}/>
                  <Route path='/edit/:id' element={<EditStudentPage/>}/>

              </Routes>
        </BrowserRouter>
    </div>
  );
}

export default App;
