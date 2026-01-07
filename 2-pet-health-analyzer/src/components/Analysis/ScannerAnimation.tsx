"use client";

import { motion } from "framer-motion";
import { Scan, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

interface ScannerAnimationProps {
  imageUrl: string;
  isScanning?: boolean;
}

export function ScannerAnimation({ imageUrl, isScanning = true }: ScannerAnimationProps) {
  return (
    <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-gray-900 shadow-2xl">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={imageUrl}
          alt="Scanning"
          className="w-full h-full object-cover opacity-80"
        />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Scanning Line */}
      {isScanning && (
        <motion.div
          className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent shadow-lg shadow-cyan-400/50"
          animate={{
            y: ["0%", "100%"],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {/* Glow Effect */}
          <div className="absolute inset-0 bg-cyan-400 blur-md opacity-50" />
        </motion.div>
      )}

      {/* Corner Markers */}
      <div className="absolute inset-6">
        <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-cyan-400 rounded-tl-lg" />
        <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-cyan-400 rounded-tr-lg" />
        <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-cyan-400 rounded-bl-lg" />
        <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-cyan-400 rounded-br-lg" />
      </div>

      {/* Center Icon */}
      {isScanning && (
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
        >
          <div className="relative">
            <motion.div
              className="w-24 h-24 rounded-full bg-cyan-500/20 flex items-center justify-center"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 0.8, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute inset-0 flex items-center justify-center"
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            >
              <Scan className="w-12 h-12 text-cyan-400" />
            </motion.div>
          </div>
        </motion.div>
      )}

      {/* Particles */}
      {isScanning && (
        <>
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-cyan-400 rounded-full"
              initial={{
                x: "50%",
                y: "100%",
                opacity: 0,
              }}
              animate={{
                y: ["100%", "0%"],
                x: [`calc(50% + ${(i - 2.5) * 50}px)`, `calc(50% + ${(i - 2.5) * 30}px)`],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeOut",
              }}
            />
          ))}
        </>
      )}

      {/* Scan Progress Ring */}
      {isScanning && (
        <div className="absolute bottom-4 right-4">
          <motion.div
            className="w-16 h-16 rounded-full border-4 border-cyan-400/30 flex items-center justify-center bg-gray-900/80 backdrop-blur-sm"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3 }}
          >
            <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
              <motion.path
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray={100}
                strokeDashoffset={100}
                strokeLinecap="round"
                className="text-cyan-400"
                animate={{ strokeDashoffset: [100, 30, 100] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              />
            </svg>
            <Sparkles className="absolute w-6 h-6 text-cyan-400" />
          </motion.div>
        </div>
      )}
    </div>
  );
}
