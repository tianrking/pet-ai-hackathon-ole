// =====================================================
// PET CSI SCANNER - 相機視圖組件
// 第二幕：現場掃描界面
// 支持相機拍攝和圖片上傳
// =====================================================

'use client';

import { useState, useRef, useCallback } from 'react';
import { Camera, Image as ImageIcon, X, Check } from 'lucide-react';
import { HUDFrame, CyberButton } from '@/components/Shared';
import { NeonText } from '@/components/Shared/NeonText';
import { useCSIStore } from '@/stores/csiStore';
import { AppStage } from '@/types';
import { cn } from '@/lib/utils';

// -----------------------------------------------------
// 主組件：相機視圖
// -----------------------------------------------------

export function CameraView() {
  const { setUploadedImage, setStage, petProfile } = useCSIStore();

  const [capturedImage, setCapturedImage] = useState<string | null>(null);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // 啟動相機
  const startCamera = useCallback(async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });

      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        setIsCameraActive(true);
      }
    } catch (error) {
      console.error('無法啟動相機:', error);
      alert('無法啟動相機，請使用圖片上傳功能。');
    }
  }, []);

  // 停止相機
  const stopCamera = useCallback(() => {
    if (videoRef.current?.srcObject) {
      const tracks = (videoRef.current.srcObject as MediaStream).getTracks();
      tracks.forEach((track) => track.stop());
      videoRef.current.srcObject = null;
      setIsCameraActive(false);
    }
  }, []);

  // 拍攝照片
  const capturePhoto = useCallback(() => {
    if (!videoRef.current || !canvasRef.current) return;

    const video = videoRef.current;
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');

    if (!context) return;

    // 設置 canvas 尺寸與視頻一致
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;

    // 繪製當前幀
    context.drawImage(video, 0, 0);

    // 轉換為 data URL
    const imageData = canvas.toDataURL('image/jpeg', 0.9);
    setCapturedImage(imageData);
    stopCamera();
  }, [stopCamera]);

  // 處理文件上傳
  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsLoading(true);

    const reader = new FileReader();
    reader.onload = (e) => {
      const result = e.target?.result as string;
      setCapturedImage(result);
      setIsLoading(false);
    };
    reader.readAsDataURL(file);
  }, []);

  // 重新拍攝
  const handleRetake = useCallback(() => {
    setCapturedImage(null);
    startCamera();
  }, [startCamera]);

  // 確認使用照片
  const handleConfirm = useCallback(() => {
    if (!capturedImage) return;

    setUploadedImage(capturedImage);
    setStage(AppStage.ANALYZING);
  }, [capturedImage, setUploadedImage, setStage]);

  // 獲取寵物類型顯示名稱
  const getPetTypeLabel = () => {
    if (!petProfile) return '寵物';

    const typeLabels: Record<string, string> = {
      dog: '狗狗',
      cat: '貓咪',
    };

    return typeLabels[petProfile.type] || '寵物';
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-2xl space-y-6">
        {/* 標題 */}
        <div className="text-center space-y-2">
          <NeonText color="blue" intensity="high">
            現場掃描
          </NeonText>
          <p className="text-hud-blue/70 text-sm">
            為 {getPetTypeLabel()} 掃描潛在風險
          </p>
        </div>

        {/* 相機/圖片預覽區域 */}
        <HUDFrame variant="default" className="overflow-hidden">
          {!capturedImage ? (
            /* 相機視圖 */
            <div className="relative aspect-video bg-cyber-gray rounded-lg overflow-hidden">
              {!isCameraActive ? (
                /* 初始狀態：顯示選項 */
                <div className="absolute inset-0 flex flex-col items-center justify-center space-y-6 p-6">
                  <div className="text-center space-y-4">
                    <div className="flex justify-center">
                      <Camera className="w-16 h-16 text-hud-blue/40" />
                    </div>
                    <p className="text-hud-blue/70 text-sm max-w-md">
                      選擇您想要掃描現場的方式
                    </p>
                  </div>

                  {/* 操作按鈕 */}
                  <div className="flex flex-col sm:flex-row gap-4">
                    <CyberButton
                      variant="primary"
                      size="lg"
                      onClick={startCamera}
                      icon={<Camera className="w-5 h-5" />}
                    >
                      啟動相機
                    </CyberButton>

                    <CyberButton
                      variant="secondary"
                      size="lg"
                      onClick={() => fileInputRef.current?.click()}
                      icon={<ImageIcon className="w-5 h-5" />}
                    >
                      從相簿選擇
                    </CyberButton>
                  </div>

                  {/* 隱藏的文件輸入 */}
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handleFileUpload}
                  />
                </div>
              ) : (
                /* 活躍相機 */
                <>
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover"
                  />

                  {/* HUD 覆蓋層 */}
                  <div className="absolute inset-0 pointer-events-none">
                    {/* 準星角落 */}
                    <div className="absolute top-4 left-4 w-12 h-12 border-l-2 border-t-2 border-neon-green" />
                    <div className="absolute top-4 right-4 w-12 h-12 border-r-2 border-t-2 border-neon-green" />
                    <div className="absolute bottom-4 left-4 w-12 h-12 border-l-2 border-b-2 border-neon-green" />
                    <div className="absolute bottom-4 right-4 w-12 h-12 border-r-2 border-b-2 border-neon-green" />

                    {/* 掃描網格 */}
                    <div className="absolute inset-0" style={{
                      backgroundImage: `
                        linear-gradient(rgba(0,255,65,0.1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(0,255,65,0.1) 1px, transparent 1px)
                      `,
                      backgroundSize: '50px 50px',
                    }} />
                  </div>

                  {/* 拍攝按鈕 */}
                  <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4">
                    <CyberButton
                      variant="danger"
                      size="lg"
                      onClick={stopCamera}
                    >
                      取消
                    </CyberButton>

                    <button
                      onClick={capturePhoto}
                      className={cn(
                        "w-20 h-20 rounded-full border-4 transition-all duration-200",
                        "hover:scale-110 active:scale-95",
                        "border-neon-green bg-neon-green/20",
                        "hover:bg-neon-green/40"
                      )}
                    >
                      <div className="w-14 h-14 rounded-full bg-neon-green m-auto" />
                    </button>
                  </div>
                </>
              )}

              {/* 隱藏的 canvas */}
              <canvas ref={canvasRef} className="hidden" />
            </div>
          ) : (
            /* 圖片預覽 */
            <div className="relative aspect-video">
              <img
                src={capturedImage}
                alt="Captured"
                className="w-full h-full object-cover rounded-lg"
              />

              {/* 確認/取消按鈕 */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-4">
                <CyberButton
                  variant="danger"
                  size="lg"
                  onClick={handleRetake}
                  icon={<X className="w-5 h-5" />}
                >
                  重新拍攝
                </CyberButton>

                <CyberButton
                  variant="primary"
                  size="lg"
                  onClick={handleConfirm}
                  icon={<Check className="w-5 h-5" />}
                >
                  確認使用
                </CyberButton>
              </div>
            </div>
          )}
        </HUDFrame>

        {/* 攝影提示 */}
        {!capturedImage && (
          <HUDFrame variant="terminal" size="sm" className="space-y-2">
            <h3 className="font-orbitron font-bold text-terminal-green text-sm mb-3">
              💡 攝影提示
            </h3>
            <ul className="space-y-1 text-xs text-terminal-green/80">
              <li>• 盡量拍攝廣角，包含整個空間</li>
              <li>• 確保光線充足，陰影不要太重</li>
              <li>• 多拍幾張不同角度（可選）</li>
              <li>• 確保寵物可能接觸的區域都在畫面中</li>
            </ul>
          </HUDFrame>
        )}
      </div>
    </div>
  );
}
