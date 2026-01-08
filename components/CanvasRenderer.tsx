import React, { useRef, useEffect } from 'react';
import { AnimationParams, DotShape, PatternType } from '../types';

interface CanvasRendererProps {
  params: AnimationParams;
}

const CanvasRenderer: React.FC<CanvasRendererProps> = ({ params }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number>(0);
  const timeRef = useRef<number>(0);

  // Helper to interpolate colors
  const hexToRgb = (hex: string) => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : { r: 0, g: 0, b: 0 };
  };

  const lerpColor = (a: string, b: string, amount: number) => {
    const colorA = hexToRgb(a);
    const colorB = hexToRgb(b);
    const r = Math.round(colorA.r + (colorB.r - colorA.r) * amount);
    const g = Math.round(colorA.g + (colorB.g - colorA.g) * amount);
    const bNum = Math.round(colorA.b + (colorB.b - colorA.b) * amount);
    return `rgb(${r},${g},${bNum})`;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      const rect = container.getBoundingClientRect();
      
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      
      ctx.scale(dpr, dpr);
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    const render = () => {
      const { width, height } = container.getBoundingClientRect();
      ctx.clearRect(0, 0, width, height);

      timeRef.current += params.speed;
      const t = timeRef.current;

      // Calculate Grid Dimensions
      const totalGridWidth = (params.cols - 1) * params.gap;
      const totalGridHeight = (params.rows - 1) * params.gap;
      const startX = (width - totalGridWidth) / 2;
      const startY = (height - totalGridHeight) / 2;
      
      const centerX = params.cols / 2;
      const centerY = params.rows / 2;

      for (let ix = 0; ix < params.cols; ix++) {
        for (let iy = 0; iy < params.rows; iy++) {
          const x = startX + ix * params.gap;
          const y = startY + iy * params.gap;
          
          let rawValue = 0;

          // Normalized coordinates (-1 to 1) for shape math
          // We adjust Y to correct aspect ratio slightly for shapes
          const u = (ix - centerX) / (params.cols * 0.5);
          const v = (iy - centerY) / (params.rows * 0.5); 
          const dist = Math.sqrt(u*u + v*v);
          const angle = Math.atan2(v, u);

          switch (params.pattern) {
            case PatternType.HeartBurst: {
                 // Geometric Scale-Invariant Heart
                 // Instead of using the implicit equation which distorts at distance,
                 // we warp the coordinate space.
                 // Formula: x^2 + (y - k|x|)^2 = r^2 produces a heart shape for any r.
                 
                 const hx = u;
                 // Flip v to point heart upwards (standard orientation)
                 const hy = -v;
                 
                 // Apply the heart warp
                 // This ensures the rings maintain heart shape even at infinity
                 const heartY = (hy + 0.1) - 0.65 * Math.abs(hx);
                 
                 // Now calculate simple euclidean distance in this distorted space
                 const heartDist = Math.sqrt(hx * hx + heartY * heartY);
                 
                 // Generate ripples
                 // -t moves them outward
                 rawValue = Math.sin(heartDist * (10 + params.frequencyX * 100) - t * 5);
                 break;
            }

            case PatternType.Pentagram: {
                // Pentagram Pattern utilizing Kaleidoscope logic
                // Symmetry = 5 for a 5-pointed star effect
                const symmetry = 5;
                // Identical math to Kaleidoscope mode, just different symmetry
                rawValue = Math.sin(dist * 12 - t * 3 + Math.cos(angle * symmetry + t) * 2);
                break;
            }

            case PatternType.Kaleidoscope: {
                // Kaleidoscope / Mandala effect
                const symmetry = 8;
                rawValue = Math.sin(dist * 12 - t * 3 + Math.cos(angle * symmetry + t) * 2);
                break;
            }
            
            case PatternType.Ripples: {
                rawValue = Math.sin(dist * (params.frequencyX * 100) - t * 5);
                break;
            }

            case PatternType.Wave:
            default: {
                 const w1 = Math.sin((ix * params.frequencyX) + (iy * params.frequencyY) + t);
                 const w2 = Math.cos((ix * params.frequencyX * 0.5) - (iy * params.frequencyY * 0.5) + (t * 0.8));
                 const distFromCenter = Math.sqrt(Math.pow(ix - centerX, 2) + Math.pow(iy - centerY, 2));
                 const w3 = Math.sin(distFromCenter * 0.1 - t * 0.5);
                 rawValue = (w1 + w2 + w3 * 0.5);
                 break;
            }
          }
          
          // Normalize to 0 - 1 range for color interpolation
          let normalizedValue = params.pattern === PatternType.Wave 
              ? (rawValue + 2.5) / 5 
              : rawValue;
              
          const clampedValue = Math.max(0, Math.min(1, normalizedValue));

          // --- FINAL SIZE CALCULATION ---
          let size = params.baseSize + (rawValue * params.amplitude);
          size = Math.max(0, size);

          // --- COLOR & OPACITY ---
          let color = lerpColor(params.colorStart, params.colorEnd, clampedValue);

          if (size < 0.1) continue;

          ctx.beginPath();
          ctx.fillStyle = color;
          
          // Bloom effect
          if (size > params.baseSize + params.amplitude * 0.6) {
             ctx.shadowBlur = size * 1.5;
             ctx.shadowColor = color;
          } else {
             ctx.shadowBlur = 0;
          }

          if (params.shape === DotShape.Circle) {
            ctx.arc(x, y, size, 0, Math.PI * 2);
          } else if (params.shape === DotShape.Square) {
            ctx.rect(x - size, y - size, size * 2, size * 2);
          } else if (params.shape === DotShape.Diamond) {
            ctx.moveTo(x, y - size * 1.4);
            ctx.lineTo(x + size * 1.4, y);
            ctx.lineTo(x, y + size * 1.4);
            ctx.lineTo(x - size * 1.4, y);
          }
          ctx.fill();
        }
      }
      
      ctx.shadowBlur = 0;
      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [params]);

  return (
    <div ref={containerRef} className="w-full h-full min-h-[400px] bg-slate-950 overflow-hidden relative shadow-2xl shadow-black border border-slate-800">
        <canvas ref={canvasRef} className="block relative z-10" />
    </div>
  );
};

export default CanvasRenderer;