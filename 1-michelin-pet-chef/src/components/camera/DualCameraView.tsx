'use client';

import { useAppStore } from '@/stores/appStore';
import { CameraView } from './CameraView';
import { Dog, Cat } from 'lucide-react';

export function DualCameraView() {
  const { petType, setPetType, petImage, foodImage, setPetImage, setFoodImage } = useAppStore();

  return (
    <div className="min-h-screen bg-gradient-to-br from-michelin-black via-neutral-900 to-michelin-black">
      {/* 頂部標題 */}
      <div className="pt-12 px-4 pb-6">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-3">
              <span className="text-4xl">🍽️</span>
              <h1 className="font-serif text-3xl text-michelin-gold font-bold">
                米其林寵物廚師
              </h1>
            </div>
            <p className="text-neutral-400 text-sm">為毛小孩尋找最安全的美食</p>
          </div>

          {/* 寵物類型選擇 */}
          <div className="flex justify-center gap-4 mb-8">
            <button
              onClick={() => setPetType('dog')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                petType === 'dog'
                  ? 'bg-michelin-gold text-michelin-black shadow-lg shadow-michelin-gold/20'
                  : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
              }`}
            >
              <Dog size={20} />
              狗狗
            </button>
            <button
              onClick={() => setPetType('cat')}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
                petType === 'cat'
                  ? 'bg-michelin-gold text-michelin-black shadow-lg shadow-michelin-gold/20'
                  : 'bg-neutral-800 text-neutral-400 hover:bg-neutral-700'
              }`}
            >
              <Cat size={20} />
              貓咪
            </button>
          </div>
        </div>
      </div>

      {/* 雙鏡頭相機 */}
      <div className="px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="grid grid-cols-2 gap-4">
            {/* 寵物相機 */}
            <div className="space-y-2">
              <CameraView
                type="pet"
                onCapture={setPetImage}
                capturedImage={petImage}
              />
            </div>

            {/* 食物相機 */}
            <div className="space-y-2">
              <CameraView
                type="food"
                onCapture={setFoodImage}
                capturedImage={foodImage}
              />
            </div>
          </div>
        </div>
      </div>

      {/* 底部提示 */}
      <div className="mt-6 px-4 pb-8">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center text-neutral-500 text-sm">
            <p>💡 提示：拍攝清晰的特寫照片，分析結果會更準確</p>
          </div>
        </div>
      </div>
    </div>
  );
}
