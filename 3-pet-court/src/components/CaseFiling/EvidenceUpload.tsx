"use client";

import { useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, Camera, X, Image as ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { APP_CONFIG } from "@/lib/constants";

interface EvidenceUploadProps {
  onImageSelect: (file: File, preview: string) => void;
  selectedImage: string | null;
  onClear: () => void;
  className?: string;
}

export function EvidenceUpload({
  onImageSelect,
  selectedImage,
  onClear,
  className,
}: EvidenceUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(
    (file: File) => {
      setError(null);

      // Validate file type
      if (!APP_CONFIG.SUPPORTED_IMAGE_FORMATS.includes(file.type)) {
        setError("請上傳 JPG、PNG 或 WebP 格式的圖片");
        return;
      }

      // Validate file size
      if (file.size > APP_CONFIG.MAX_IMAGE_SIZE) {
        setError("圖片大小不能超過 10MB");
        return;
      }

      // Create preview
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelect(file, reader.result as string);
      };
      reader.readAsDataURL(file);
    },
    [onImageSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];
      if (file) {
        handleFile(file);
      }
    },
    [handleFile]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        handleFile(file);
      }
    },
    [handleFile]
  );

  return (
    <div className={cn("w-full", className)}>
      <h3 className="font-cour text-2xl text-court-gold text-center mb-6">
        上傳案發現場照片
      </h3>

      <AnimatePresence mode="wait">
        {selectedImage ? (
          <motion.div
            key="preview"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="relative"
          >
            <div className="court-card p-4">
              <div className="relative aspect-square max-w-md mx-auto">
                <img
                  src={selectedImage}
                  alt="案發現場"
                  className="w-full h-full object-contain rounded-lg"
                />
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={onClear}
                  className="absolute top-2 right-2 w-10 h-10 bg-court-robe/90 backdrop-blur-sm rounded-full flex items-center justify-center text-court-gold hover:bg-red-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </motion.button>
              </div>
              <p className="text-center text-court-gold-light/80 mt-4 text-sm">
                ✓ 證據已上傳
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              className={cn(
                "relative border-2 border-dashed rounded-xl p-12 text-center transition-all duration-300",
                isDragging
                  ? "border-court-gold bg-court-gold/10 scale-105"
                  : "border-court-gold/40 hover:border-court-gold/60 bg-court-robe/40"
              )}
            >
              {/* Upload Icon */}
              <motion.div
                className="mb-6 flex justify-center"
                animate={isDragging ? { scale: 1.2 } : { scale: 1 }}
              >
                <div className="relative">
                  <Upload className="w-16 h-16 text-court-gold/60" />
                  <motion.div
                    className="absolute inset-0 bg-court-gold/20 rounded-full blur-xl"
                    animate={
                      isDragging
                        ? { scale: [1, 1.5, 1], opacity: [0.5, 1, 0.5] }
                        : { scale: 1, opacity: 0 }
                    }
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                </div>
              </motion.div>

              {/* Instructions */}
              <div className="space-y-2 mb-6">
                <p className="text-court-gold text-lg font-semibold">
                  拖拽圖片到這裡
                </p>
                <p className="text-court-gold-light/70 text-sm">
                  或點擊下方按鈕選擇文件
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 justify-center">
                <label className="court-button cursor-pointer">
                  <Upload className="w-5 h-5 inline mr-2" />
                  選擇文件
                  <input
                    type="file"
                    className="hidden"
                    accept={APP_CONFIG.SUPPORTED_IMAGE_FORMATS.join(",")}
                    onChange={handleFileInput}
                  />
                </label>

                <button className="bg-court-robe/80 backdrop-blur-sm text-court-gold font-semibold px-6 py-3 rounded-lg border-2 border-court-gold hover:bg-court-robe transition-all flex items-center gap-2">
                  <Camera className="w-5 h-5" />
                  拍攝照片
                </button>
              </div>

              {/* Tips */}
              <div className="mt-8 p-4 bg-court-wood/30 rounded-lg">
                <h4 className="font-cour text-court-gold text-sm mb-2 flex items-center gap-2">
                  <ImageIcon className="w-4 h-4" />
                  攝影建議
                </h4>
                <ul className="text-xs text-court-gold-light/70 space-y-1">
                  <li>• 確保光線充足，細節清晰</li>
                  <li>• 盡量拍攝破壞物品的特寫</li>
                  <li>• 如果可能，拍下「嫌疑犯」</li>
                  <li>• 顯示破壞範圍和程度</li>
                </ul>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-4 p-4 bg-red-600/20 border border-red-500/50 rounded-lg text-red-400 text-sm"
              >
                {error}
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
