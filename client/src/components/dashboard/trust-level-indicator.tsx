import { useEffect, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Shield, TrendingUp, TrendingDown } from 'lucide-react';

export default function TrustLevelIndicator() {
  const [trustLevel, setTrustLevel] = useState(0);
  const [trend, setTrend] = useState<'up' | 'down' | 'stable'>('stable');

  useEffect(() => {
    // Generate random trust level based on various factors
    const generateTrustLevel = () => {
      const baseLevel = 75; // Base trust level
      const timeOfDay = new Date().getHours();
      const dayOfWeek = new Date().getDay();
      
      // Mood-based factors (simulated)
      const moodFactors = [
        Math.random() * 20 - 10, // Random mood swing (-10 to +10)
        timeOfDay > 9 && timeOfDay < 17 ? 5 : -3, // Work hours boost
        dayOfWeek === 1 ? -5 : 0, // Monday blues
        dayOfWeek === 5 ? 3 : 0, // Friday boost
      ];

      const calculatedLevel = baseLevel + moodFactors.reduce((sum, factor) => sum + factor, 0);
      const finalLevel = Math.max(50, Math.min(100, calculatedLevel)); // Clamp between 50-100

      return Math.round(finalLevel);
    };

    const updateTrustLevel = () => {
      const previousLevel = trustLevel;
      const newLevel = generateTrustLevel();
      
      setTrustLevel(newLevel);
      
      if (newLevel > previousLevel + 2) {
        setTrend('up');
      } else if (newLevel < previousLevel - 2) {
        setTrend('down');
      } else {
        setTrend('stable');
      }
    };

    // Initial update
    updateTrustLevel();

    // Update every 30 seconds to simulate mood changes
    const interval = setInterval(updateTrustLevel, 30000);

    return () => clearInterval(interval);
  }, [trustLevel]);

  const getTrustColor = (level: number) => {
    if (level >= 90) return 'text-green-600 bg-green-100';
    if (level >= 80) return 'text-blue-600 bg-blue-100';
    if (level >= 70) return 'text-yellow-600 bg-yellow-100';
    if (level >= 60) return 'text-orange-600 bg-orange-100';
    return 'text-red-600 bg-red-100';
  };

  const getTrustLabel = (level: number) => {
    if (level >= 95) return 'EXCELLENT';
    if (level >= 90) return 'VERY HIGH';
    if (level >= 80) return 'HIGH';
    if (level >= 70) return 'GOOD';
    if (level >= 60) return 'MODERATE';
    return 'LOW';
  };

  const getTrendIcon = () => {
    if (trend === 'up') return <TrendingUp className="h-3 w-3 text-green-500" />;
    if (trend === 'down') return <TrendingDown className="h-3 w-3 text-red-500" />;
    return null;
  };

  return (
    <Card className="border-0 bg-gradient-to-r from-purple-100 to-purple-50" data-testid="card-trust-level">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-200 rounded-full">
              <Shield className="h-4 w-4 text-purple-600" />
            </div>
            <div>
              <h3 className="font-semibold text-sm text-gray-700">Trust Level</h3>
              <div className="flex items-center gap-2">
                <span className="text-lg font-bold text-purple-900" data-testid="text-trust-score">
                  {trustLevel}/100
                </span>
                {getTrendIcon()}
              </div>
            </div>
          </div>
          
          <div className="text-right">
            <Badge 
              className={`${getTrustColor(trustLevel)} border-0 font-semibold`}
              data-testid="badge-trust-rating"
            >
              {getTrustLabel(trustLevel)}
            </Badge>
            <p className="text-xs text-gray-500 mt-1">
              Mood-based rating
            </p>
          </div>
        </div>

        {/* Trust Level Bar */}
        <div className="mt-3">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all duration-1000"
              style={{ width: `${trustLevel}%` }}
              data-testid="progress-trust-level"
            />
          </div>
        </div>

        <div className="flex justify-between text-xs text-gray-500 mt-1">
          <span>Factors: Work hours, mood, day of week</span>
          <span>Updates every 30s</span>
        </div>
      </CardContent>
    </Card>
  );
}