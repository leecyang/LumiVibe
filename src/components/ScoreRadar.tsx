import React from 'react';
import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';

interface ScoreRadarProps {
  scores: {
    outfit: number;
    makeup: number;
    atmosphere: number;
  };
  size?: 'small' | 'medium' | 'large';
}

const ScoreRadar: React.FC<ScoreRadarProps> = ({ scores, size = 'medium' }) => {
  const data = [
    {
      subject: '穿搭协调度',
      score: scores.outfit,
      fullMark: 10,
    },
    {
      subject: '妆容气质度',
      score: scores.makeup,
      fullMark: 10,
    },
    {
      subject: '整体氛围感',
      score: scores.atmosphere,
      fullMark: 10,
    },
  ];

  const sizeConfig = {
    small: { height: 200, fontSize: 10 },
    medium: { height: 250, fontSize: 12 },
    large: { height: 300, fontSize: 14 },
  };

  const config = sizeConfig[size];

  return (
    <div className="w-full" style={{ height: config.height }}>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} margin={{ top: 20, right: 30, bottom: 20, left: 30 }}>
          <PolarGrid 
            stroke="#e5e7eb" 
            strokeWidth={1}
          />
          <PolarAngleAxis 
            dataKey="subject" 
            tick={{ 
              fontSize: config.fontSize, 
              fill: '#6b7280',
              fontWeight: 500
            }}
            className="text-gray-600"
          />
          <PolarRadiusAxis 
            angle={90} 
            domain={[0, 10]} 
            tick={{ 
              fontSize: config.fontSize - 2, 
              fill: '#9ca3af' 
            }}
            tickCount={6}
          />
          <Radar
            name="Score"
            dataKey="score"
            stroke="#FF6B6B"
            fill="#FF6B6B"
            fillOpacity={0.2}
            strokeWidth={3}
            dot={{ 
              fill: '#FF6B6B', 
              strokeWidth: 2, 
              stroke: '#fff',
              r: 4 
            }}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ScoreRadar;