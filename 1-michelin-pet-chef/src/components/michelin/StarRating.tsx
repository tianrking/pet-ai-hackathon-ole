'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

interface StarRatingProps {
  stars: 1 | 2 | 3;
}

export function StarRating({ stars }: StarRatingProps) {
  return (
    <div className="flex justify-center gap-3">
      {[1, 2, 3].map((index) => (
        <motion.div
          key={index}
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            delay: index * 0.15,
            type: "spring",
            stiffness: 200
          }}
        >
          <Star
            size={48}
            className={
              index <= stars
                ? 'fill-michelin-gold text-michelin-gold'
                : 'text-neutral-600'
            }
          />
        </motion.div>
      ))}
    </div>
  );
}
