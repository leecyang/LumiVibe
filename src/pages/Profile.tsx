import React, { useState } from 'react';
import { ArrowLeft, Settings, User, Camera, Heart, TrendingUp, Award, LogOut } from 'lucide-react';
import { Link } from 'react-router-dom';

const Profile: React.FC = () => {
  const [user] = useState({
    name: '小美',
    avatar: '',
    joinDate: '2024-01-01',
    totalPhotos: 15,
    averageScore: 8.5,
    bestScore: 9.2,
    streak: 7
  });

  const achievements = [
    { id: 1, title: '连续打卡7天', icon: '🔥', unlocked: true },
    { id: 2, title: '首次9分+', icon: '⭐', unlocked: true },
    { id: 3, title: '拍照达人', icon: '📸', unlocked: false },
    { id: 4, title: '时尚先锋', icon: '👗', unlocked: false }
  ];

  const menuItems = [
    { icon: Settings, label: '设置', path: '/settings' },
    { icon: Heart, label: '我的收藏', path: '/favorites' },
    { icon: TrendingUp, label: '成长报告', path: '/report' },
    { icon: Award, label: '成就中心', path: '/achievements' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-orange-50">
      {/* Header */}
      <header className="flex items-center justify-between p-4 bg-white shadow-sm">
        <Link to="/" className="p-2">
          <ArrowLeft className="w-6 h-6 text-gray-800" />
        </Link>
        <h1 className="text-lg font-semibold text-gray-800">个人中心</h1>
        <button className="p-2">
          <Settings className="w-6 h-6 text-gray-800" />
        </button>
      </header>

      <div className="px-4 pb-20">
        {/* Profile Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6 mt-4">
          <div className="flex items-center space-x-4 mb-6">
            {/* Avatar */}
            <div className="relative">
              <div className="w-20 h-20 bg-gradient-to-br from-coral-400 to-coral-600 rounded-full flex items-center justify-center">
                {user.avatar ? (
                  <img src={user.avatar} alt="Avatar" className="w-full h-full rounded-full object-cover" />
                ) : (
                  <User className="w-10 h-10 text-white" />
                )}
              </div>
              <button className="absolute -bottom-1 -right-1 w-8 h-8 bg-white rounded-full shadow-md flex items-center justify-center">
                <Camera className="w-4 h-4 text-gray-600" />
              </button>
            </div>
            
            {/* User Info */}
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-800 mb-1">{user.name}</h2>
              <p className="text-gray-600 text-sm mb-2">
                加入于 {new Date(user.joinDate).toLocaleDateString('zh-CN')}
              </p>
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-lg font-bold text-coral-500">{user.totalPhotos}</div>
                  <div className="text-xs text-gray-600">照片</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-mint-500">{user.averageScore}</div>
                  <div className="text-xs text-gray-600">平均分</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-purple-500">{user.streak}</div>
                  <div className="text-xs text-gray-600">连续天</div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-gradient-to-r from-coral-50 to-coral-100 rounded-xl p-3 text-center">
              <div className="text-lg font-bold text-coral-600 mb-1">{user.bestScore}</div>
              <div className="text-xs text-coral-600">最高分</div>
            </div>
            <div className="bg-gradient-to-r from-mint-50 to-mint-100 rounded-xl p-3 text-center">
              <div className="text-lg font-bold text-mint-600 mb-1">85%</div>
              <div className="text-xs text-mint-600">进步率</div>
            </div>
            <div className="bg-gradient-to-r from-purple-50 to-purple-100 rounded-xl p-3 text-center">
              <div className="text-lg font-bold text-purple-600 mb-1">12</div>
              <div className="text-xs text-purple-600">本月</div>
            </div>
          </div>
        </div>

        {/* Achievements */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-6">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">成就徽章</h3>
          <div className="grid grid-cols-4 gap-4">
            {achievements.map((achievement) => (
              <div
                key={achievement.id}
                className={`text-center p-3 rounded-xl ${
                  achievement.unlocked
                    ? 'bg-gradient-to-b from-yellow-50 to-yellow-100'
                    : 'bg-gray-50'
                }`}
              >
                <div className={`text-2xl mb-2 ${achievement.unlocked ? '' : 'grayscale opacity-50'}`}>
                  {achievement.icon}
                </div>
                <div className={`text-xs ${achievement.unlocked ? 'text-yellow-700' : 'text-gray-500'}`}>
                  {achievement.title}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Menu Items */}
        <div className="bg-white rounded-2xl shadow-sm mb-6">
          {menuItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className={`flex items-center justify-between p-4 ${
                index !== menuItems.length - 1 ? 'border-b border-gray-100' : ''
              }`}
            >
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-gray-600" />
                </div>
                <span className="text-gray-800 font-medium">{item.label}</span>
              </div>
              <ArrowLeft className="w-5 h-5 text-gray-400 rotate-180" />
            </Link>
          ))}
        </div>

        {/* Logout Button */}
        <button className="w-full bg-white rounded-2xl p-4 shadow-sm flex items-center justify-center space-x-3 text-red-500">
          <LogOut className="w-5 h-5" />
          <span className="font-medium">退出登录</span>
        </button>
      </div>
    </div>
  );
};

export default Profile;