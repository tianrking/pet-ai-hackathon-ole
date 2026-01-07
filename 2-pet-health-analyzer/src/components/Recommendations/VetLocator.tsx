"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Phone, Clock, Navigation, Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface VetClinic {
  id: string;
  name: string;
  address: string;
  phone: string;
  distance: string;
  rating: number;
  isOpen: boolean;
  hours?: string;
  isEmergency?: boolean;
}

// Mock data - replace with real API calls
const mockClinics: VetClinic[] = [
  {
    id: "1",
    name: "愛動物醫院",
    address: "台北市信義區信義路五段7號",
    phone: "02-2345-6789",
    distance: "1.2 km",
    rating: 4.8,
    isOpen: true,
    hours: "09:00 - 21:00",
    isEmergency: false,
  },
  {
    id: "2",
    name: "24小時急診動物醫院",
    address: "台北市大安區敦化南路二段76號",
    phone: "02-2789-0123",
    distance: "2.5 km",
    rating: 4.6,
    isOpen: true,
    hours: "24小時",
    isEmergency: true,
  },
  {
    id: "3",
    name: "快樂寵物醫院",
    address: "台北市松山區南京東路五段123號",
    phone: "02-2578-4567",
    distance: "3.1 km",
    rating: 4.5,
    isOpen: false,
    hours: "10:00 - 20:00",
    isEmergency: false,
  },
];

export function VetLocator() {
  const [selectedClinic, setSelectedClinic] = useState<VetClinic | null>(null);

  const handleNavigate = (clinic: VetClinic) => {
    // Open in Google Maps or other map service
    const query = encodeURIComponent(clinic.address);
    window.open(`https://www.google.com/maps/search/?api=1&query=${query}`, "_blank");
  };

  const handleCall = (phone: string) => {
    window.open(`tel:${phone}`);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <MapPin className="w-5 h-5 text-primary" />
          附近獸醫診所
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Clinic List */}
        <div className="space-y-3">
          {mockClinics.map((clinic, index) => (
            <motion.div
              key={clinic.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <button
                onClick={() => setSelectedClinic(clinic.id === selectedClinic?.id ? null : clinic)}
                className={cn(
                  "w-full text-left p-4 rounded-lg border-2 transition-all hover:shadow-md",
                  selectedClinic?.id === clinic.id
                    ? "border-primary bg-primary/5"
                    : "border-gray-200 hover:border-primary/50"
                )}
              >
                {/* Header */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="font-semibold text-gray-900">{clinic.name}</h4>
                      {clinic.isEmergency && (
                        <Badge variant="urgent" className="text-xs">
                          24h 急診
                        </Badge>
                      )}
                      {!clinic.isOpen && (
                        <Badge variant="secondary" className="text-xs">
                          休息中
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 text-sm text-gray-600">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{clinic.address}</span>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-lg font-bold text-primary">{clinic.distance}</div>
                    <div className="flex items-center gap-1 text-sm text-yellow-600">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <span>{clinic.rating}</span>
                    </div>
                  </div>
                </div>

                {/* Hours */}
                <div className="flex items-center gap-1.5 text-sm text-gray-600 mb-3">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{clinic.hours}</span>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 gap-1.5"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNavigate(clinic);
                    }}
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    導航
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="flex-1 gap-1.5"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCall(clinic.phone);
                    }}
                  >
                    <Phone className="w-3.5 h-3.5" />
                    致電
                  </Button>
                </div>
              </button>
            </motion.div>
          ))}
        </div>

        {/* Notice */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-900"
        >
          <strong>提示：</strong>建議先致電確認營業時間和是否接受急診病例
        </motion.div>
      </CardContent>
    </Card>
  );
}
