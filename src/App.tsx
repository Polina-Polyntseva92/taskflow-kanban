import { Routes, Route, Navigate } from 'react-router-dom';
import { AnalyticsPage } from './pages/AnalyticsPage/AnalyticsPage';
import { BoardPage } from './pages/BoardPage/BoardPage';
import { Header } from './components/Header/Header';
import './App.scss';

function App() {

  return (
    <div className='app'>
      <Header />
      <main className='app-main'>
        <Routes>
          <Route path='/' element={<BoardPage />} />
          <Route path='/analytics' element={<AnalyticsPage />} />
          <Route path='*' element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
};

export default App;
