import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { UpdatePrompt } from './components/UpdatePrompt';
import { HomePage } from './features/home/HomePage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
      <UpdatePrompt />
    </BrowserRouter>
  );
}
