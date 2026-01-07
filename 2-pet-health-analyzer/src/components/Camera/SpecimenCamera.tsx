"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Camera, X, Upload, Image as ImageIcon, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

interface SpecimenCameraProps {
  mode: string;
  onCapture: (imageUrl: string) => void;
  onCancel: () => void;
}

export function SpecimenCamera({ mode, onCapture, onCancel }: SpecimenCameraProps) {
  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = useCallback((file: File) => {
    if (file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];
      if (file) {
        handleFileSelect(file);
      }
    },
    [handleFileSelect]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleFileInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        handleFileSelect(file);
      }
    },
    [handleFileSelect]
  );

  const handleConfirm = () => {
    if (previewImage) {
      onCapture(previewImage);
    }
  };

  const handleRetake = () => {
    setPreviewImage(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            {mode === "poop" && "便便模式"}
            {mode === "vomit" && "嘔吐物模式"}
            {mode === "skin" && "皮膚問題模式"}
            {mode === "eye" && "眼睛分泌物模式"}
          </h2>
          <p className="text-gray-600 mt-1">
            上傳照片進行 AI 分析
          </p>
        </div>
        <Button variant="ghost" size="icon" onClick={onCancel}>
          <X className="w-5 h-5" />
        </Button>
      </div>

      {/* Camera / Upload Area */}
      <AnimatePresence mode="wait">
        {!previewImage ? (
          <motion.div
            key="upload"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="relative"
          >
            {/* Drop Zone */}
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className={cn(
                "relative border-2 border-dashed rounded-2xl p-12",
                "transition-all duration-300",
                "flex flex-col items-center justify-center gap-4",
                isDragging
                  ? "border-primary bg-primary/5 scale-[1.02]"
                  : "border-gray-300 bg-gray-50 hover:border-primary/50 hover:bg-gray-100"
              )}
            >
              {/* Icon */}
              <motion.div
                className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/80 text-white flex items-center justify-center shadow-lg"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Camera className="w-10 h-10" />
              </motion.div>

              {/* Text */}
              <div className="text-center space-y-2">
                <p className="text-lg font-semibold text-gray-900">
                  拖放照片到這裡
                </p>
                <p className="text-sm text-gray-600">
                  或點擊下方按鈕選擇照片
                </p>
              </div>

              {/* Upload Button */}
              <div className="flex gap-3 mt-4">
                <Button
                  size="lg"
                  onClick={() => fileInputRef.current?.click()}
                  className="gap-2"
                >
                  <Upload className="w-5 h-5" />
                  選擇照片
                </Button>
                <Button size="lg" variant="outline" className="gap-2">
                  <ImageIcon className="w-5 h-5" />
                  從相機拍攝
                </Button>
              </div>

              {/* Hidden Input */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileInputChange}
                className="hidden"
              />
            </div>

            {/* Tips Alert */}
            <Alert className="mt-4">
              <Sparkles className="w-4 h-4" />
              <AlertDescription className="ml-2">
                <strong>提示：</strong>確保照片清晰、光線充足，盡量近距離拍攝以獲得最佳分析效果
              </AlertDescription>
            </Alert>
          </motion.div>
        ) : (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="space-y-4"
          >
            {/* Preview Image */}
            <div className="relative rounded-2xl overflow-hidden bg-gray-900 shadow-xl">
              <img
                src={previewImage}
                alt="Preview"
                className="w-full h-auto max-h-[500px] object-contain"
              />

              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                variant="outline"
                size="lg"
                onClick={handleRetake}
                className="flex-1"
              >
                重新拍攝
              </Button>
              <Button
                size="lg"
                onClick={handleConfirm}
                className="flex-1 gap-2"
              >
                <Sparkles className="w-5 h-5" />
                開始分析
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
