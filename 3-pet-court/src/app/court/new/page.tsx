"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import { useCourtStore } from "@/stores/courtStore";
import { CaseType, PetInfo, CaseStatus } from "@/types";
import { generateId, generateCaseNumber } from "@/lib/constants";
import { CourtScene, CourtSection } from "@/components/Courtroom/CourtScene";
import { CaseTypeSelector } from "@/components/CaseFiling/CaseTypeSelector";
import { EvidenceUpload } from "@/components/CaseFiling/EvidenceUpload";
import { PetInfoForm } from "@/components/CaseFiling/PetInfoForm";
import { FileCaseButton, StepIndicator } from "@/components/CaseFiling/FileCaseButton";
import { CourtroomLoading } from "@/components/Shared/Loading";

export default function NewCasePage() {
  const router = useRouter();
  const { setCurrentCase, setStage, setEvidence } = useCourtStore();

  const [currentStep, setCurrentStep] = useState<1 | 2 | 3>(1);
  const [selectedType, setSelectedType] = useState<CaseType | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [petInfo, setPetInfo] = useState<PetInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const steps = [
    { label: "案件類型", completed: currentStep > 1, current: currentStep === 1 },
    { label: "上傳證據", completed: currentStep > 2, current: currentStep === 2 },
    { label: "嫌疑人信息", completed: currentStep > 3, current: currentStep === 3 },
  ];

  const handleTypeSelect = (type: CaseType) => {
    setSelectedType(type);
    setTimeout(() => setCurrentStep(2), 300);
  };

  const handleImageSelect = (file: File, preview: string) => {
    setSelectedFile(file);
    setSelectedImage(preview);
  };

  const handleImageClear = () => {
    setSelectedFile(null);
    setSelectedImage(null);
  };

  const handlePetInfoSubmit = (info: PetInfo) => {
    setPetInfo(info);
    handleFileCase();
  };

  const handleFileCase = async () => {
    if (!selectedType || !selectedFile || !petInfo) return;

    setIsLoading(true);

    // Simulate API call to create case
    await new Promise((resolve) => setTimeout(resolve, 1500));

    // Create the case
    const newCase = {
      id: generateId(),
      caseNumber: generateCaseNumber(),
      status: CaseStatus.FILED,
      type: selectedType,
      pet: petInfo,
      evidence: {
        id: generateId(),
        caseId: generateId(),
        imageUrl: selectedImage!,
        thumbnailUrl: selectedImage!,
        originalFilename: selectedFile.name,
        fileSize: selectedFile.size,
        dimensions: { width: 1920, height: 1080 }, // Mock dimensions
        uploadedAt: new Date(),
      },
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setCurrentCase(newCase);
    setEvidence(newCase.evidence);
    setStage("analyze");

    router.push("/court/session");
  };

  if (isLoading) {
    return (
      <CourtScene>
        <CourtroomLoading stage="uploading" />
      </CourtScene>
    );
  }

  return (
    <CourtScene>
      <div className="max-w-4xl mx-auto">
        {/* Step Indicator */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-12"
        >
          <StepIndicator steps={steps} />
        </motion.div>

        {/* Form Steps */}
        <AnimatePresence mode="wait">
          {/* Step 1: Case Type Selection */}
          {currentStep === 1 && (
            <CourtSection key="step1">
              <CaseTypeSelector
                selectedType={selectedType}
                onTypeSelect={handleTypeSelect}
              />
              {selectedType && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-8 text-center"
                >
                  <button
                    onClick={() => setCurrentStep(2)}
                    className="court-button"
                  >
                    下一步：上傳證據
                  </button>
                </motion.div>
              )}
            </CourtSection>
          )}

          {/* Step 2: Evidence Upload */}
          {currentStep === 2 && (
            <CourtSection key="step2">
              <EvidenceUpload
                onImageSelect={handleImageSelect}
                selectedImage={selectedImage}
                onClear={handleImageClear}
              />
              {selectedImage && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-8 flex gap-4 justify-center"
                >
                  <button
                    onClick={() => setCurrentStep(1)}
                    className="bg-court-robe/80 text-court-gold px-6 py-3 rounded-lg border-2 border-court-gold hover:bg-court-robe transition-all"
                  >
                    上一步
                  </button>
                  <button
                    onClick={() => setCurrentStep(3)}
                    className="court-button"
                  >
                    下一步：嫌疑人信息
                  </button>
                </motion.div>
              )}
            </CourtSection>
          )}

          {/* Step 3: Pet Info */}
          {currentStep === 3 && (
            <CourtSection key="step3">
              <PetInfoForm onSubmit={handlePetInfoSubmit} />
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="mt-8 flex gap-4 justify-center"
              >
                <button
                  onClick={() => setCurrentStep(2)}
                  className="bg-court-robe/80 text-court-gold px-6 py-3 rounded-lg border-2 border-court-gold hover:bg-court-robe transition-all"
                >
                  上一步
                </button>
              </motion.div>
            </CourtSection>
          )}
        </AnimatePresence>
      </div>
    </CourtScene>
  );
}

// Need to import AnimatePresence
import { AnimatePresence } from "framer-motion";
