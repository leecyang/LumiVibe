import React from 'react';
import { Camera, MessageCircle, TrendingUp, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import BottomNavigation from '../components/BottomNavigation';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-orange-50">
      {/* Header */}
      <header className="px-6 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-gray-800">LumiVibe</h1>
          <Link to="/profile" className="w-8 h-8 bg-coral-500 rounded-full"></Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-6 pb-20">
        {/* Today's Check-in */}
        <section className="mb-8">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">今日打卡</h2>
          <Link 
            to="/camera"
            className="block w-full bg-gradient-to-r from-coral-500 to-coral-400 rounded-2xl p-8 text-center shadow-lg"
          >
            <Camera className="w-12 h-12 text-white mx-auto mb-4" />
            <h3 className="text-xl font-bold text-white mb-2">开始今日分析</h3>
            <p className="text-coral-100">记录你的美丽瞬间</p>
          </Link>
        </section>

        {/* Recent History */}
        <section className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">最近记录</h2>
            <Link to="/history" className="text-coral-500 text-sm">查看全部</Link>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[1, 2, 3].map((item) => (
              <div key={item} className="bg-white rounded-xl p-3 shadow-sm">
                <div className="w-full h-20 bg-gray-200 rounded-lg mb-2"></div>
                <div className="text-xs text-gray-600">昨天</div>
                <div className="text-sm font-medium text-coral-500">8.5分</div>
              </div>
            ))}
          </div>
        </section>

        {/* AI Assistant */}
        <section>
          <h2 className="text-lg font-semibold text-gray-800 mb-4">AI助手</h2>
          <Link 
            to="/chat"
            className="block bg-white rounded-2xl p-6 shadow-sm border border-gray-100"
          >
            <div className="flex items-center">
              <div className="w-12 h-12 bg-mint-100 rounded-full flex items-center justify-center mr-4">
                <Sparkles className="w-6 h-6 text-mint-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-800">小美助手</h3>
                <p className="text-gray-600 text-sm">今天想聊什么呢？</p>
              </div>
              <MessageCircle className="w-5 h-5 text-gray-400" />
            </div>
          </Link>
        </section>
      </main>

      <BottomNavigation />
    </div>
  );
};

export default Home;