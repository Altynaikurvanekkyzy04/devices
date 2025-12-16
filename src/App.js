import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ListPage from './pages/ListPage';
import DetailsPage from './pages/DetailsPage';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<ListPage />} />
        <Route path="/objects/:id" element={<DetailsPage />} />
      </Routes>
    </BrowserRouter>
  );
}

