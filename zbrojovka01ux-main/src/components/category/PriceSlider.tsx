import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Slider } from '@/components/ui/slider';

interface PriceSliderProps {
  priceRange: [number, number];
  onPriceRangeChange: (range: [number, number]) => void;
  maxPrice: number;
  priceCheckpoints: number[];
}

const PriceSlider = ({ priceRange, onPriceRangeChange, maxPrice, priceCheckpoints }: PriceSliderProps) => {
  const cpCount = priceCheckpoints.length;
  const stepSize = cpCount > 1 ? 100 / (cpCount - 1) : 100;

  const priceToPosition = useCallback((price: number): number => {
    for (let i = 0; i < priceCheckpoints.length - 1; i++) {
      if (price <= priceCheckpoints[i + 1]) {
        const cpLow = priceCheckpoints[i];
        const cpHigh = priceCheckpoints[i + 1];
        const fraction = cpHigh === cpLow ? 0 : (price - cpLow) / (cpHigh - cpLow);
        return (i + fraction) * stepSize;
      }
    }
    return 100;
  }, [priceCheckpoints, stepSize]);

  const positionToPrice = useCallback((pos: number): number => {
    const idx = pos / stepSize;
    const nearest = Math.round(idx);
    return priceCheckpoints[Math.min(nearest, priceCheckpoints.length - 1)] ?? maxPrice;
  }, [priceCheckpoints, stepSize, maxPrice]);

  const [localPos, setLocalPos] = useState<[number, number]>([
    priceToPosition(priceRange[0]),
    priceToPosition(priceRange[1]),
  ]);
  const draggingRef = useRef(false);

  // Sync from parent when not dragging
  useEffect(() => {
    if (!draggingRef.current) {
      setLocalPos([priceToPosition(priceRange[0]), priceToPosition(priceRange[1])]);
    }
  }, [priceRange, priceToPosition]);

  const displayMin = positionToPrice(localPos[0]);
  const displayMax = positionToPrice(localPos[1]);

  const handleChange = useCallback((values: number[]) => {
    draggingRef.current = true;
    setLocalPos([values[0], values[1]]);
  }, []);

  const handleCommit = useCallback((values: number[]) => {
    draggingRef.current = false;
    const newMin = positionToPrice(values[0]);
    const newMax = positionToPrice(values[1]);
    setLocalPos([priceToPosition(newMin), priceToPosition(newMax)]);
    onPriceRangeChange([Math.min(newMin, newMax), Math.max(newMin, newMax)]);
  }, [positionToPrice, priceToPosition, onPriceRangeChange]);

  return (
    <div className="pt-2 pb-2">
      <Slider
        min={0}
        max={100}
        step={0.1}
        value={localPos}
        onValueChange={handleChange}
        onValueCommit={handleCommit}
        className="w-full"
      />
      <div className="flex items-center justify-between mt-3">
        <span className="text-sm font-medium text-foreground">{displayMin.toLocaleString('cs-CZ')} Kč</span>
        <span className="text-sm font-medium text-foreground">{displayMax.toLocaleString('cs-CZ')} Kč</span>
      </div>
    </div>
  );
};

export default PriceSlider;
