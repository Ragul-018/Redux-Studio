import React from 'react';
import ConstructionPage from './components/ConstructionPage';

const App: React.FC = () => {
  return (
    <div className="min-h-screen w-full bg-brand text-white overflow-hidden relative cursor-none">
      <ConstructionPage />
    </div>
  );
};

export default App;