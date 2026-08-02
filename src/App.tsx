import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './queryClient';
import { LanguageProvider } from './context/LanguageContext';
import Home from './pages/Home';
import Detail from './pages/Detail';

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <BrowserRouter>
          {/* Decorative background pokeball — fixed, centered, very subtle */}
          <div className="pokebola-bg-deco" aria-hidden="true">
            <div className="pokebola">
              <div className="pokebola-botao"></div>
            </div>
          </div>
          <div className="relative z-10">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/pokemon/:name" element={<Detail />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
        </BrowserRouter>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
