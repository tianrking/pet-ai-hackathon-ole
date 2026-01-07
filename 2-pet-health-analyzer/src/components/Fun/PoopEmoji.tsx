"use client";

import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Volume2, Heart } from "lucide-react";
import { PoopPersonality } from "@/types";
import { POOP_PERSONALITIES } from "@/lib/constants";
import { cn } from "@/lib/utils";

interface PoopEmojiProps {
  personality: PoopPersonality;
  message: string;
  onPlayVoice?: () => void;
  delay?: number;
}

export function PoopEmoji({
  personality,
  message,
  onPlayVoice,
  delay = 0,
}: PoopEmojiProps) {
  const personalityConfig = POOP_PERSONALITIES[personality];

  // Personality-based animations
  const getAnimation = () => {
    switch (personality) {
      case PoopPersonality.CHEERFUL:
        return {
          float: {
            y: [0, -15, 0],
            rotate: [0, 5, -5, 0],
          },
          bounce: {
            scale: [1, 1.1, 1],
          },
        };
      case PoopPersonality.SAD:
        return {
          float: {
            y: [0, 5, 0],
          },
          bounce: {
            scale: [1, 0.95, 1],
          },
        };
      case PoopPersonality.GRUMPY:
        return {
          float: {
            x: [0, -5, 5, -5, 0],
          },
          bounce: {
            scale: [1, 1.05, 1],
          },
        };
      case PoopPersonality.EMBARRASSED:
        return {
          float: {
            scale: [1, 0.98, 1],
          },
          bounce: {
            rotate: [0, -3, 3, 0],
          },
        };
      default:
        return {
          float: {
            y: [0, -10, 0],
          },
          bounce: {
            scale: [1, 1.05, 1],
          },
        };
    }
  };

  const animations = getAnimation();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, rotate: -180 }}
      animate={{ opacity: 1, scale: 1, rotate: 0 }}
      transition={{
        delay,
        type: "spring",
        bounce: 0.5,
        duration: 0.8,
      }}
      className="w-full"
    >
      <Card className="overflow-hidden">
        <CardContent className="p-8">
          {/* Emoji Character */}
          <div className="flex flex-col items-center gap-6">
            {/* Main Emoji */}
            <motion.div
              className="relative"
              animate={{
                ...animations.float,
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              {/* Glow Effect */}
              <motion.div
                className="absolute inset-0 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 blur-xl opacity-30"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />

              {/* Emoji Base */}
              <motion.div
                className="relative w-32 h-32 rounded-full bg-gradient-to-br from-amber-500 to-amber-700 flex items-center justify-center text-6xl shadow-2xl"
                animate={animations.bounce}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              >
                💩

                {/* Face Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                  {personality === PoopPersonality.CHEERFUL && (
                    <motion.div
                      className="text-4xl"
                      animate={{
                        rotate: [0, 10, -10, 0],
                      }}
                      transition={{
                        duration: 0.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      😊
                    </motion.div>
                  )}

                  {personality === PoopPersonality.SAD && (
                    <motion.div
                      className="text-4xl"
                      animate={{
                        y: [0, 2, 0],
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      😢
                    </motion.div>
                  )}

                  {personality === PoopPersonality.GRUMPY && (
                    <motion.div
                      className="text-4xl"
                      animate={{
                        x: [0, -3, 3, -3, 0],
                      }}
                      transition={{
                        duration: 0.3,
                        repeat: Infinity,
                      }}
                    >
                      😤
                    </motion.div>
                  )}

                  {personality === PoopPersonality.EMBARRASSED && (
                    <motion.div
                      className="text-4xl"
                      animate={{
                        scale: [1, 0.95, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      😳
                    </motion.div>
                  )}

                  {personality === PoopPersonality.WORRIED && (
                    <motion.div
                      className="text-4xl"
                      animate={{
                        rotate: [0, 5, -5, 0],
                      }}
                      transition={{
                        duration: 0.8,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      😰
                    </motion.div>
                  )}
                </div>

                {/* Accessories */}
                {personalityConfig.accessories && personalityConfig.accessories.length > 0 && (
                  <div className="absolute -top-2 -right-2 flex gap-1">
                    {personalityConfig.accessories.map((accessory, index) => (
                      <motion.div
                        key={index}
                        className="text-2xl"
                        animate={{
                          y: [0, -5, 0],
                        }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                          delay: index * 0.2,
                          ease: "easeInOut",
                        }}
                      >
                        {accessory}
                      </motion.div>
                    ))}
                  </div>
                )}
              </motion.div>

              {/* Sparkles for cheerful */}
              {personality === PoopPersonality.CHEERFUL && (
                <>
                  {[...Array(6)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-2 h-2 bg-yellow-400 rounded-full"
                      style={{
                        top: "50%",
                        left: "50%",
                      }}
                      animate={{
                        x: [0, Math.cos(i * 60 * Math.PI / 180) * 60],
                        y: [0, Math.sin(i * 60 * Math.PI / 180) * 60],
                        opacity: [1, 0],
                        scale: [1, 0],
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

              {/* Tears for sad */}
              {personality === PoopPersonality.SAD && (
                <>
                  {[...Array(2)].map((_, i) => (
                    <motion.div
                      key={i}
                      className={cn(
                        "absolute w-1.5 h-4 bg-blue-400 rounded-full",
                        i === 0 ? "left-8 top-16" : "right-8 top-16"
                      )}
                      animate={{
                        y: [0, 20],
                        opacity: [1, 0],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        delay: i * 0.5,
                        ease: "easeIn",
                      }}
                    />
                  ))}
                </>
              )}

              {/* Sweat drops for worried/embarrassed */}
              {(personality === PoopPersonality.WORRIED || personality === PoopPersonality.EMBARRASSED) && (
                <motion.div
                  className="absolute -right-2 top-4 w-2 h-4 bg-blue-300 rounded-full"
                  animate={{
                    y: [0, 15],
                    opacity: [1, 0],
                  }}
                  transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: "easeIn",
                  }}
                />
              )}
            </motion.div>

            {/* Message Bubble */}
            <motion.div
              className="relative max-w-sm"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: delay + 0.5 }}
            >
              {/* Bubble */}
              <div className="bg-white border-2 border-gray-200 rounded-2xl p-4 shadow-lg relative">
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-8 border-l-transparent border-r-8 border-r-transparent border-b-8 border-b-white" />

                <p className="text-center text-gray-800 font-medium">
                  {message}
                </p>
              </div>

              {/* Play Voice Button */}
              {onPlayVoice && (
                <motion.div
                  className="flex justify-center mt-4"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: delay + 0.8 }}
                >
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={onPlayVoice}
                    className="gap-2"
                  >
                    <Volume2 className="w-4 h-4" />
                    播放語音
                  </Button>
                </motion.div>
              )}
            </motion.div>

            {/* Interaction Buttons */}
            <motion.div
              className="flex gap-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: delay + 1 }}
            >
              <Button
                variant="ghost"
                size="sm"
                className="gap-2 text-pink-500 hover:text-pink-600 hover:bg-pink-50"
              >
                <Heart className="w-4 h-4" />
                安慰寶寶
              </Button>
            </motion.div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}
