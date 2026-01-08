import React, { useState } from 'react';
import CanvasRenderer from './components/CanvasRenderer';
import ControlPanel from './components/ControlPanel';
import { AnimationParams, DEFAULT_PARAMS } from './types';

const App: React.FC = () => {
  const [params, setParams] = useState<AnimationParams>(DEFAULT_PARAMS);

  return (
    <div className="flex h-screen w-screen bg-slate-950 overflow-hidden">
      
      {/* Sidebar Controls */}
      <ControlPanel 
        params={params} 
        onChange={setParams} 
      />

      {/* Main Canvas Area - Updated background to #949494 */}
      <main className="flex-1 relative bg-[#949494] flex flex-col items-center justify-center p-8">
        
        {/* Background decorative elements - Adjusted to be subtle overlays on top of the grey */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white/10 via-transparent to-black/10 pointer-events-none"></div>
        
        <div className="relative w-full h-full max-w-7xl max-h-[90vh] z-10">
          <CanvasRenderer params={params} />
        </div>
      </main>

    </div>
  );
};

export default App;