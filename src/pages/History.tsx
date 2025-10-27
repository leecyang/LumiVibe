import React, { useState } from 'react';
import { ArrowLeft, TrendingUp, Calendar, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const History: React.FC = () => {
  const [viewMode, setViewMode] = useState<'list' | 'chart'>('list');

  // 模拟历史数据
  const historyData = [
    {
      id: '1',
      date: '2024-01-15',
      outfitScore: 8.5,
      makeupScore: 9.2,
      atmosphereScore: 8.8,
      overallScore: 8.8,
      imageUrl: '',
      comment: '今天的妆容很棒！'
    },
    {
      id: '2',
      date: '2024-01-14',
      outfitScore: 7.8,
      makeupScore: 8.5,
      atmosphereScore: 8.2,
      overallScore: 8.2,
      imageUrl: '',
      comment: '穿搭很有个性'
    },
    {
      id: '3',
      date: '2024-01-13',
      outfitScore: 9.0,
      makeupScore: 8.8,
      atmosphereScore: 9.2,
      overallScore: 9.0,
      imageUrl: '',
      comment: '完美的一天！'
    },
    {
      id: '4',
      date: '2024-01-12',
      outfitScore: 8.2,
      makeupScore: 8.0,
      atmosphereScore: 8.5,
      overallScore: 8.2,
      imageUrl: '',
      comment: '气质很好'
    },
    {
      id: '5',
      date: '2024-01-11',
      outfitScore: 7.5,
      makeupScore: 8.3,
      atmosphereScore: 7.8,
      overallScore: 7.9,
      imageUrl: '',
      comment: '自然清新'
    }
  ];

  // 趋势图数据
  const trendData = historyData.reverse().map((item, index) => ({
    day: `第${index + 1}天`,
    穿搭: item.outfitScore,
    妆容: item.makeupScore,
    氛围: item.atmosphereScore,
    综合: item.overallScore
  }));

  const getScoreColor = (score: number) => {
    if (score >= 9) return 'text-green-500';
    if (score >= 8) return 'text-coral-500';
    if (score >= 7) return 'text-yellow-500';
    return 'text-gray-500';
  };

  const getScoreBg = (score: number) => {
    if (score >= 9) return 'bg-green-100';
    if (score >= 8) return 'bg-coral-100';
    if (score >= 7) return 'bg-yellow-100';
    return 'bg-gray-100';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-orange-50">
      {/* Header */}
      <header className="flex items-center justify-between p-4 bg-white shadow-sm">
        <Link to="/" className="p-2">
          <ArrowLeft className="w-6 h-6 text-gray-800" />
        </Link>
        <h1 className="text-lg font-semibold text-gray-800">历史记录</h1>
        <button className="p-2">
          <Filter className="w-6 h-6 text-gray-800" />
        </button>
      </header>

      {/* View Mode Toggle */}
      <div className="px-4 py-3">
        <div className="flex bg-gray-100 rounded-xl p-1">
          <button
            onClick={() => setViewMode('list')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              viewMode === 'list'
                ? 'bg-white text-gray-800 shadow-sm'
                : 'text-gray-600'
            }`}
          >
            <Calendar className="w-4 h-4 inline mr-2" />
            时间轴
          </button>
          <button
            onClick={() => setViewMode('chart')}
            className={`flex-1 py-2 px-4 rounded-lg text-sm font-medium transition-colors ${
              viewMode === 'chart'
                ? 'bg-white text-gray-800 shadow-sm'
                : 'text-gray-600'
            }`}
          >
            <TrendingUp className="w-4 h-4 inline mr-2" />
            趋势图
          </button>
        </div>
      </div>

      <div className="px-4 pb-20">
        {viewMode === 'list' ? (
          /* Timeline View */
          <div className="space-y-4">
            {historyData.map((item, index) => (
              <Link
                key={item.id}
                to={`/analysis/${item.id}`}
                className="block bg-white rounded-2xl p-4 shadow-sm"
              >
                <div className="flex items-center space-x-4">
                  {/* Photo Placeholder */}
                  <div className="w-16 h-16 bg-gray-200 rounded-xl flex-shrink-0"></div>
                  
                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-gray-600">
                        {new Date(item.date).toLocaleDateString('zh-CN')}
                      </span>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${getScoreBg(item.overallScore)} ${getScoreColor(item.overallScore)}`}>
                        {item.overallScore}分
                      </div>
                    </div>
                    
                    <p className="text-gray-800 text-sm mb-2">{item.comment}</p>
                    
                    {/* Score Bars */}
                    <div className="space-y-1">
                      <div className="flex items-center text-xs">
                        <span className="w-12 text-gray-600">穿搭</span>
                        <div className="flex-1 h-1 bg-gray-200 rounded-full mx-2">
                          <div 
                            className="h-full bg-coral-500 rounded-full"
                            style={{ width: `${(item.outfitScore / 10) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-coral-500 font-medium">{item.outfitScore}</span>
                      </div>
                      <div className="flex items-center text-xs">
                        <span className="w-12 text-gray-600">妆容</span>
                        <div className="flex-1 h-1 bg-gray-200 rounded-full mx-2">
                          <div 
                            className="h-full bg-mint-500 rounded-full"
                            style={{ width: `${(item.makeupScore / 10) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-mint-500 font-medium">{item.makeupScore}</span>
                      </div>
                      <div className="flex items-center text-xs">
                        <span className="w-12 text-gray-600">氛围</span>
                        <div className="flex-1 h-1 bg-gray-200 rounded-full mx-2">
                          <div 
                            className="h-full bg-purple-500 rounded-full"
                            style={{ width: `${(item.atmosphereScore / 10) * 100}%` }}
                          ></div>
                        </div>
                        <span className="text-purple-500 font-medium">{item.atmosphereScore}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        ) : (
          /* Chart View */
          <div className="space-y-6">
            {/* Overall Trend */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">综合评分趋势</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <XAxis dataKey="day" className="text-xs" />
                    <YAxis domain={[6, 10]} className="text-xs" />
                    <Line 
                      type="monotone" 
                      dataKey="综合" 
                      stroke="#FF6B6B" 
                      strokeWidth={3}
                      dot={{ fill: '#FF6B6B', strokeWidth: 2, r: 4 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Detailed Trends */}
            <div className="bg-white rounded-2xl p-6 shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">各维度趋势</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={trendData}>
                    <XAxis dataKey="day" className="text-xs" />
                    <YAxis domain={[6, 10]} className="text-xs" />
                    <Line 
                      type="monotone" 
                      dataKey="穿搭" 
                      stroke="#FF6B6B" 
                      strokeWidth={2}
                      dot={{ fill: '#FF6B6B', r: 3 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="妆容" 
                      stroke="#4ECDC4" 
                      strokeWidth={2}
                      dot={{ fill: '#4ECDC4', r: 3 }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="氛围" 
                      stroke="#9B59B6" 
                      strokeWidth={2}
                      dot={{ fill: '#9B59B6', r: 3 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              
              {/* Legend */}
              <div className="flex justify-center space-x-6 mt-4">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-coral-500 rounded-full mr-2"></div>
                  <span className="text-sm text-gray-600">穿搭</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-mint-500 rounded-full mr-2"></div>
                  <span className="text-sm text-gray-600">妆容</span>
                </div>
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-purple-500 rounded-full mr-2"></div>
                  <span className="text-sm text-gray-600">氛围</span>
                </div>
              </div>
            </div>

            {/* Statistics */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
                <div className="text-2xl font-bold text-coral-500 mb-1">
                  {(historyData.reduce((sum, item) => sum + item.overallScore, 0) / historyData.length).toFixed(1)}
                </div>
                <div className="text-sm text-gray-600">平均分</div>
              </div>
              <div className="bg-white rounded-2xl p-4 shadow-sm text-center">
                <div className="text-2xl font-bold text-mint-500 mb-1">
                  {Math.max(...historyData.map(item => item.overallScore))}
                </div>
                <div className="text-sm text-gray-600">最高分</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default History;