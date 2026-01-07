"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Dog, Cat, Star } from "lucide-react";
import { PetSpecies, PetInfo } from "@/types";
import { cn } from "@/lib/utils";

interface PetInfoFormProps {
  onSubmit: (petInfo: PetInfo) => void;
  className?: string;
}

export function PetInfoForm({ onSubmit, className }: PetInfoFormProps) {
  const [name, setName] = useState("");
  const [species, setSpecies] = useState<PetSpecies>(PetSpecies.DOG);
  const [breed, setBreed] = useState("");
  const [age, setAge] = useState("");
  const [ageUnit, setAgeUnit] = useState<"months" | "years">("months");
  const [weight, setWeight] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim()) return;

    onSubmit({
      name: name.trim(),
      species,
      breed: breed.trim() || undefined,
      age: age ? parseInt(age) : undefined,
      ageUnit,
      weight: weight ? parseFloat(weight) : undefined,
    });
  };

  const isValid = name.trim().length > 0;

  return (
    <form onSubmit={handleSubmit} className={cn("w-full", className)}>
      <h3 className="font-cour text-2xl text-court-gold text-center mb-6">
        嫌疑人信息
      </h3>

      <div className="court-card max-w-md mx-auto space-y-6">
        {/* Pet Name */}
        <div>
          <label className="block text-court-gold text-sm font-semibold mb-2">
            寵物名字 *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="例如：旺財、咪咪、小黑..."
            className="w-full px-4 py-3 bg-court-wood/50 border border-court-gold/30 rounded-lg text-court-gold placeholder:text-court-gold-light/40 focus:outline-none focus:border-court-gold transition-colors"
            required
          />
        </div>

        {/* Species Selection */}
        <div>
          <label className="block text-court-gold text-sm font-semibold mb-2">
            種類
          </label>
          <div className="flex gap-4">
            {[
              { value: PetSpecies.DOG, label: "狗狗", icon: Dog },
              { value: PetSpecies.CAT, label: "貓貓", icon: Cat },
              { value: PetSpecies.OTHER, label: "其他", icon: Star },
            ].map((option) => {
              const Icon = option.icon;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setSpecies(option.value)}
                  className={cn(
                    "flex-1 p-4 rounded-lg border-2 transition-all flex flex-col items-center gap-2",
                    species === option.value
                      ? "border-court-gold bg-court-gold/20"
                      : "border-court-gold/30 hover:border-court-gold/60"
                  )}
                >
                  <Icon
                    className={cn(
                      "w-6 h-6",
                      species === option.value
                        ? "text-court-gold"
                        : "text-court-gold-light/60"
                    )}
                  />
                  <span
                    className={cn(
                      "text-sm font-semibold",
                      species === option.value
                        ? "text-court-gold"
                        : "text-court-gold-light/70"
                    )}
                  >
                    {option.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Breed */}
        <div>
          <label className="block text-court-gold text-sm font-semibold mb-2">
            品種（選填）
          </label>
          <input
            type="text"
            value={breed}
            onChange={(e) => setBreed(e.target.value)}
            placeholder="例如：金毛尋回犬、英國短毛貓..."
            className="w-full px-4 py-3 bg-court-wood/50 border border-court-gold/30 rounded-lg text-court-gold placeholder:text-court-gold-light/40 focus:outline-none focus:border-court-gold transition-colors"
          />
        </div>

        {/* Age */}
        <div>
          <label className="block text-court-gold text-sm font-semibold mb-2">
            年齡（選填）
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="8"
              min="0"
              max="30"
              className="flex-1 px-4 py-3 bg-court-wood/50 border border-court-gold/30 rounded-lg text-court-gold placeholder:text-court-gold-light/40 focus:outline-none focus:border-court-gold transition-colors"
            />
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => setAgeUnit("months")}
                className={cn(
                  "px-4 py-3 rounded-lg border-2 transition-all font-semibold",
                  ageUnit === "months"
                    ? "border-court-gold bg-court-gold/20 text-court-gold"
                    : "border-court-gold/30 text-court-gold-light/60 hover:border-court-gold/60"
                )}
              >
                個月
              </button>
              <button
                type="button"
                onClick={() => setAgeUnit("years")}
                className={cn(
                  "px-4 py-3 rounded-lg border-2 transition-all font-semibold",
                  ageUnit === "years"
                    ? "border-court-gold bg-court-gold/20 text-court-gold"
                    : "border-court-gold/30 text-court-gold-light/60 hover:border-court-gold/60"
                )}
              >
                歲
              </button>
            </div>
          </div>
        </div>

        {/* Weight */}
        <div>
          <label className="block text-court-gold text-sm font-semibold mb-2">
            體重（選填）
          </label>
          <div className="relative">
            <input
              type="number"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              placeholder="25"
              min="0"
              max="100"
              step="0.1"
              className="w-full px-4 py-3 pr-16 bg-court-wood/50 border border-court-gold/30 rounded-lg text-court-gold placeholder:text-court-gold-light/40 focus:outline-none focus:border-court-gold transition-colors"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-court-gold-light/60 font-semibold">
              kg
            </span>
          </div>
        </div>

        {/* Submit Button */}
        <motion.button
          type="submit"
          disabled={!isValid}
          whileHover={isValid ? { scale: 1.02 } : {}}
          whileTap={isValid ? { scale: 0.98 } : {}}
          className={cn(
            "w-full py-4 rounded-lg font-semibold text-lg transition-all",
            isValid
              ? "court-button"
              : "bg-court-wood/50 text-court-gold-light/40 cursor-not-allowed"
          )}
        >
          確認嫌疑人信息
        </motion.button>
      </div>
    </form>
  );
}
