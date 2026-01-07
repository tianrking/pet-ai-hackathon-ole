'use client';

import { useState, useRef, useEffect } from 'react';
import { Camera, FlipHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface CameraViewProps {
  type: 'pet' | 'food';
  onCapture: (image: string) => void;
  capturedImage?: string | null;
}

export function CameraView({ type, onCapture, capturedImage }: CameraViewProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  const [error, setError] = useState<string | null>(null);

  const startCamera = async () => {
    try {
      setError(null);
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode },
        audio: false,
      });
      setStream(mediaStream);

      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
        videoRef.current.play();
      }
    } catch (err) {
      setError('無法訪問相機，請檢查權限設置');
      console.error('Camera access error:', err);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current) return;

    const canvas = document.createElement('canvas');
    canvas.width = videoRef.current.videoWidth;
    canvas.height = videoRef.current.videoHeight;

    const ctx = canvas.getContext('2d');
    if (ctx && videoRef.current) {
      // 如果是前置鏡頭，需要水平翻轉
      if (facingMode === 'user') {
        ctx.translate(canvas.width, 0);
        ctx.scale(-1, 1);
      }
      ctx.drawImage(videoRef.current, 0, 0);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
      onCapture(dataUrl);
    }
  };

  const flipCamera = () => {
    stopCamera();
    setFacingMode(prev => prev === 'user' ? 'environment' : 'user');
  };

  const clearPhoto = () => {
    onCapture('');
  };

  useEffect(() => {
    startCamera();
    return () => stopCamera();
  }, [facingMode]);

  const title = type === 'pet' ? '寵物照片' : '食物照片';
  const subtitle = type === 'pet' ? '拍攝可愛的臉' : '拍攝食物特寫';

  return (
    <div className="relative aspect-[3/4] bg-neutral-800 rounded-2xl overflow-hidden shadow-lg">
      {capturedImage ? (
        // 顯示已拍攝的照片
        <div className="relative w-full h-full">
          <img
            src={capturedImage}
            alt={title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4">
            <Button
              variant="danger"
              size="sm"
              onClick={clearPhoto}
              className="rounded-full p-2 h-10 w-10"
            >
              <X size={20} />
            </Button>
          </div>
        </div>
      ) : error ? (
        // 錯誤提示
        <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center">
          <Camera size={48} className="text-neutral-500 mb-2" />
          <p className="text-red-400 text-sm">{error}</p>
          <Button
            variant="outline"
            size="sm"
            onClick={startCamera}
            className="mt-4"
          >
            重試
          </Button>
        </div>
      ) : stream ? (
        // 相機預覽
        <>
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            autoPlay
            playsInline
            muted
          />
          <div className="absolute top-4 left-4">
            <div className="bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
              <span className="text-white text-sm font-medium">{title}</span>
            </div>
          </div>

          {/* 控制按鈕 */}
          <div className="absolute bottom-6 left-0 right-0 flex justify-center items-center gap-4 px-4">
            <Button
              variant="outline"
              size="sm"
              onClick={flipCamera}
              className="rounded-full bg-black/50 border-white/20 text-white hover:bg-black/70"
            >
              <FlipHorizontal size={20} />
            </Button>
            <button
              onClick={capturePhoto}
              className="w-16 h-16 rounded-full bg-white border-4 border-michelin-gold hover:scale-105 transition-transform active:scale-95"
            />
          </div>
        </>
      ) : (
        // 加載中
        <div className="w-full h-full flex flex-col items-center justify-center text-neutral-500">
          <div className="w-12 h-12 border-4 border-michelin-gold border-t-transparent rounded-full animate-spin mb-3" />
          <p className="text-sm">啟動相機中...</p>
        </div>
      )}
    </div>
  );
}
