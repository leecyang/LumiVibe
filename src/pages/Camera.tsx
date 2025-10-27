import React, { useState, useRef } from 'react';
import { Camera as CameraIcon, Upload, ArrowLeft, RotateCcw } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const Camera: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!selectedImage) return;
    
    setIsAnalyzing(true);
    // 模拟AI分析过程
    setTimeout(() => {
      setIsAnalyzing(false);
      navigate('/analysis/demo');
    }, 3000);
  };

  const resetImage = () => {
    setSelectedImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <header className="flex items-center justify-between p-4 text-white">
        <Link to="/" className="p-2">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <h1 className="text-lg font-semibold">拍照分析</h1>
        <div className="w-10"></div>
      </header>

      {/* Camera/Preview Area */}
      <div className="flex-1 flex flex-col items-center justify-center px-6">
        {selectedImage ? (
          <div className="relative w-full max-w-sm">
            <img 
              src={selectedImage} 
              alt="Selected" 
              className="w-full rounded-2xl shadow-lg"
            />
            <button
              onClick={resetImage}
              className="absolute top-4 right-4 w-10 h-10 bg-black bg-opacity-50 rounded-full flex items-center justify-center"
            >
              <RotateCcw className="w-5 h-5 text-white" />
            </button>
          </div>
        ) : (
          <div className="w-full max-w-sm h-96 bg-gray-800 rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-gray-600">
            <CameraIcon className="w-16 h-16 text-gray-400 mb-4" />
            <p className="text-gray-400 text-center">
              拍摄或上传你的自拍照
              <br />
              让AI为你分析
            </p>
          </div>
        )}
      </div>

      {/* Controls */}
      <div className="p-6 space-y-4">
        {selectedImage ? (
          <button
            onClick={handleAnalyze}
            disabled={isAnalyzing}
            className="w-full bg-gradient-to-r from-coral-500 to-coral-400 text-white py-4 rounded-2xl font-semibold disabled:opacity-50"
          >
            {isAnalyzing ? '分析中...' : '开始AI分析'}
          </button>
        ) : (
          <div className="flex space-x-4">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 bg-white text-gray-800 py-4 rounded-2xl font-semibold flex items-center justify-center"
            >
              <Upload className="w-5 h-5 mr-2" />
              相册选择
            </button>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 bg-gradient-to-r from-coral-500 to-coral-400 text-white py-4 rounded-2xl font-semibold flex items-center justify-center"
            >
              <CameraIcon className="w-5 h-5 mr-2" />
              拍照
            </button>
          </div>
        )}
        
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileSelect}
          className="hidden"
        />
      </div>

      {/* Loading Overlay */}
      {isAnalyzing && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-2xl p-8 text-center">
            <div className="w-16 h-16 border-4 border-coral-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">AI分析中</h3>
            <p className="text-gray-600">正在为你分析穿搭、妆容和气质...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Camera;