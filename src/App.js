import './App.css';
import Header from './components/header/header';
import Header2 from './components/header2/header2';
import ApiPage from './pages/api/api';
import BasketPage from './pages/basket/basket';
import DetailPage from './pages/detail/detail';
import HomePage from './pages/home/home';
import { Routes, Route } from 'react-router-dom'


function App() {

  return (
    <div className="App">
      <Header2 />
      <Routes>
        <Route path='/' element={<HomePage />} />
        <Route path='/detail/:id' element={<DetailPage />} />
        <Route path='/basket' element={<BasketPage />} />
      </Routes>
      
      {/* <Header />
      <ApiPage /> */}
    </div>
  );
}

export default App; 