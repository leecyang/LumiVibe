import React, { useState } from 'react';
import { ArrowLeft, Share2, Download, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import ScoreRadar from '../components/ScoreRadar';

const Analysis: React.FC = () => {
  const { id } = useParams();

  // 模拟分析数据
  const analysisData = {
    scores: {
      outfit: 8.5,
      makeup: 9.2,
      atmosphere: 8.8
    },
    overall: 8.8,
    comment: "今天的整体造型非常棒！妆容清新自然，穿搭色彩搭配和谐，整体氛围感很好。建议可以尝试更多层次的配饰来提升整体的精致度。",
    suggestions: [
      "可以尝试添加一些精致的配饰",
      "妆容可以稍微加强眼部轮廓",
      "服装颜色搭配已经很好了"
    ]
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-orange-50">
      {/* Header */}
      <header className="flex items-center justify-between p-4">
        <Link to="/camera" className="p-2">
          <ArrowLeft className="w-6 h-6 text-gray-800" />
        </Link>
        <h1 className="text-lg font-semibold text-gray-800">分析结果</h1>
        <button className="p-2">
          <Share2 className="w-6 h-6 text-gray-800" />
        </button>
      </header>

      <div className="px-6 pb-20">
        {/* Photo */}
        <div className="mb-6">
          <div className="w-full h-64 bg-gray-200 rounded-2xl mb-4"></div>
          <p className="text-sm text-gray-600 text-center">
            {new Date().toLocaleDateString('zh-CN')} · 今日分析
          </p>
        </div>

        {/* Overall Score */}
        <div className="bg-white rounded-2xl p-6 mb-6 shadow-sm">
          <div className="text-center mb-6">
            <div className="text-4xl font-bold text-coral-500 mb-2">{analysisData.overall}</div>
            <div className="text-gray-600">综合评分</div>
          </div>
          
          {/* Radar Chart */}
          <ScoreRadar scores={analysisData.scores} size="medium" />
          
          {/* Individual Scores */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-800">{analysisData.scores.outfit}</div>
              <div className="text-xs text-gray-600">穿搭协调度</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-800">{analysisData.scores.makeup}</div>
              <div className="text-xs text-gray-600">妆容气质度</div>
            </div>
            <div className="text-center">
              <div className="text-lg font-semibold text-gray-800">{analysisData.scores.atmosphere}</div>
              <div className="text-xs text-gray-600">整体氛围感</div>
            </div>
          </div>
        </div>

        {/* AI Comment */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
            <MessageCircle className="w-5 h-5 text-coral-500 mr-2" />
            AI点评
          </h3>
          <p className="text-gray-700 leading-relaxed">{analysisData.comment}</p>
        </div>

        {/* Suggestions */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">提升建议</h3>
          <div className="space-y-3">
            {analysisData.suggestions.map((suggestion, index) => (
              <div key={index} className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-coral-100 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                  <span className="text-coral-500 text-sm font-medium">{index + 1}</span>
                </div>
                <p className="text-gray-700 text-sm">{suggestion}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Chat with AI */}
        <Link 
          to="/chat"
          className="block bg-gradient-to-r from-mint-500 to-mint-400 rounded-2xl p-4 text-center shadow-sm"
        >
          <MessageCircle className="w-6 h-6 text-white mx-auto mb-2" />
          <span className="text-white font-semibold">与AI助手聊聊</span>
        </Link>
      </div>
    </div>
  );
};

export default Analysis;