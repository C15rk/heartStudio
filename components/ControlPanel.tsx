import React from 'react';
import { AnimationParams, DotShape, PatternType } from '../types';
import { Play, Pause } from 'lucide-react';

interface ControlPanelProps {
  params: AnimationParams;
  onChange: (newParams: AnimationParams) => void;
}

const Label = ({ children }: { children: React.ReactNode }) => (
  <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase tracking-wider">
    {children}
  </label>
);

const Section = ({ title, children }: { title: string, children: React.ReactNode }) => (
  <div className="mb-8 pb-8 border-b border-slate-200 last:border-0 last:mb-0 last:pb-0">
    <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
      {title}
    </h3>
    <div className="space-y-5">
      {children}
    </div>
  </div>
);

interface SliderProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  paramKey: keyof AnimationParams;
  onParamChange: (key: keyof AnimationParams, value: any) => void;
}

const Slider = ({ label, value, min, max, step, paramKey, onParamChange }: SliderProps) => (
  <div>
    <div className="flex justify-between mb-2">
      <span className="text-xs font-medium text-slate-600">{label}</span>
      <span className="text-xs text-slate-500 font-mono bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
        {typeof value === 'number' ? value.toFixed(3) : value}
      </span>
    </div>
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(e) => onParamChange(paramKey, parseFloat(e.target.value))}
      className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#949494] hover:accent-gray-500 transition-colors focus:outline-none focus:ring-2 focus:ring-gray-400/20"
    />
  </div>
);

const ControlPanel: React.FC<ControlPanelProps> = ({ params, onChange }) => {
  const handleParamChange = (key: keyof AnimationParams, value: any) => {
    onChange({ ...params, [key]: value });
  };

  return (
    <div className="bg-white border-r border-slate-200 flex flex-col h-full transition-all duration-300 shadow-lg relative z-20 w-80">
      
      {/* Header */}
      <div className="p-5 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-2">
              <span className="text-2xl">🪩</span>
              <h1 className="font-bold text-slate-900 text-lg tracking-tight">Matrix Studio</h1>
          </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
          
        <Section title="Pattern & Grid">
          <div className="mb-4">
              <Label>Animation Mode</Label>
              <div className="relative">
                  <select
                      value={params.pattern}
                      onChange={(e) => handleParamChange('pattern', e.target.value)}
                      className="w-full bg-white text-sm text-slate-900 border border-slate-300 rounded-lg p-2.5 focus:outline-none focus:ring-2 focus:ring-[#949494] focus:border-[#949494] font-medium shadow-sm appearance-none"
                  >
                      <option value={PatternType.Wave}>🌊 Wave Terrain</option>
                      <option value={PatternType.HeartBurst}>💖 Heart Burst</option>
                      <option value={PatternType.Pentagram}>⭐ Pentagram Burst</option>
                      <option value={PatternType.Ripples}>💧 Rain Ripples</option>
                      <option value={PatternType.Kaleidoscope}>🌀 Kaleidoscope</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-slate-500">
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
              </div>
          </div>

          <Slider label="Grid Columns" value={params.cols} min={10} max={100} step={1} paramKey="cols" onParamChange={handleParamChange} />
          <Slider label="Grid Rows" value={params.rows} min={10} max={80} step={1} paramKey="rows" onParamChange={handleParamChange} />
          <Slider label="Gap Spacing" value={params.gap} min={5} max={60} step={1} paramKey="gap" onParamChange={handleParamChange} />
          
          <div className="grid grid-cols-2 gap-3 mt-4">
               <div>
                  <Label>Shape</Label>
                  <select
                      value={params.shape}
                      onChange={(e) => handleParamChange('shape', e.target.value)}
                      className="w-full bg-white text-xs text-slate-700 border border-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#949494] shadow-sm"
                  >
                      <option value={DotShape.Circle}>Circle</option>
                      <option value={DotShape.Square}>Square</option>
                      <option value={DotShape.Diamond}>Diamond</option>
                  </select>
              </div>
               <div>
                   <Label>Base Size</Label>
                   <input 
                      type="number" 
                      value={params.baseSize} 
                      onChange={(e) => handleParamChange('baseSize', parseFloat(e.target.value))}
                      className="w-full bg-white text-xs text-slate-700 border border-slate-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-[#949494] shadow-sm"
                   />
               </div>
          </div>
        </Section>

        <Section title="Physics Modifiers">
          <Slider label="Frequency X" value={params.frequencyX} min={0} max={0.3} step={0.001} paramKey="frequencyX" onParamChange={handleParamChange} />
          <Slider label="Frequency Y" value={params.frequencyY} min={0} max={0.3} step={0.001} paramKey="frequencyY" onParamChange={handleParamChange} />
          <Slider label="Amplitude / Size" value={params.amplitude} min={0} max={15} step={0.1} paramKey="amplitude" onParamChange={handleParamChange} />
          <Slider label="Animation Speed" value={params.speed} min={0} max={0.1} step={0.001} paramKey="speed" onParamChange={handleParamChange} />
        </Section>

        <Section title="Color Palette">
          <div className="flex gap-4">
              <div className="flex-1">
                  <Label>Low Value</Label>
                  <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-lg border border-slate-200">
                      <input
                          type="color"
                          value={params.colorStart}
                          onChange={(e) => handleParamChange('colorStart', e.target.value)}
                          className="w-8 h-8 rounded cursor-pointer bg-transparent border-none p-0"
                      />
                      <span className="text-xs font-mono text-slate-600">{params.colorStart}</span>
                  </div>
              </div>
              <div className="flex-1">
                  <Label>High Value</Label>
                  <div className="flex items-center gap-2 bg-slate-50 p-1.5 rounded-lg border border-slate-200">
                       <input
                          type="color"
                          value={params.colorEnd}
                          onChange={(e) => handleParamChange('colorEnd', e.target.value)}
                          className="w-8 h-8 rounded cursor-pointer bg-transparent border-none p-0"
                      />
                      <span className="text-xs font-mono text-slate-600">{params.colorEnd}</span>
                  </div>
              </div>
          </div>
        </Section>

        <div className="mt-8 pt-6 border-t border-slate-200 text-center">
          <button 
              onClick={() => {
                  handleParamChange('speed', params.speed === 0 ? 0.02 : 0);
              }}
              className={`w-full py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all shadow-md active:scale-95 ${
                  params.speed === 0 
                  ? 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-emerald-200' 
                  : 'bg-white border-2 border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50'
              }`}
          >
              {params.speed === 0 ? <><Play className="w-4 h-4 fill-current"/> Resume Animation</> : <><Pause className="w-4 h-4 fill-current"/> Pause Animation</>}
          </button>
        </div>

      </div>
    </div>
  );
};

export default ControlPanel;