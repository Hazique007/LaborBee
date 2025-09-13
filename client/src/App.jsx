import React from 'react'
import { BrowserRouter
  , RouterProvider,
  Route,
  Routes } from 'react-router-dom'
  import HomePage from './Pages/HomePage'
  import DetailsPage from './pages/DetailsPage';
export const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/home" element={<HomePage />} />
        <Route path="/details" element={<DetailsPage />} />
      </Routes>
    </BrowserRouter>
  )
};

export default App;
