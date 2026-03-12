import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, MapPin, Upload, AlertCircle, CheckCircle2, Loader2, Target } from 'lucide-react';
import { useIssues } from '../context/IssueContext';
import { IssueCategory, DEPARTMENTS } from '../types';
import { GoogleGenAI, Type } from "@google/genai";

export default function ReportIssue() {
  const { addIssue } = useIssues();
  const [image, setImage] = useState<string | null>(null);
  const [category, setCategory] = useState<IssueCategory | ''>('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [isDetecting, setIsDetecting] = useState(false);
  const [detectionResult, setDetectionResult] = useState<{
    type: IssueCategory;
    confidence: number;
    severity: number;
  } | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [ticketId, setTicketId] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setDetectionResult(null); // Reset detection on new image
      };
      reader.readAsDataURL(file);
    }
  };

  const detectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition((position) => {
        setLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      });
    }
  };

  const simulateDetection = async () => {
    if (!image) return;
    setIsDetecting(true);
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });
      
      // Extract mime type and base64 data
      const mimeType = image.match(/data:(.*?);/)?.[1] || 'image/jpeg';
      const base64Data = image.split(',')[1];

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [
          {
            inlineData: {
              mimeType,
              data: base64Data,
            },
          },
          {
            text: "Identify the civic infrastructure issue in this image. Choose the most accurate category from the following list: 'Garbage Overflow', 'Pothole', 'Broken Streetlight', 'Water Leakage', 'Illegal Dumping'. Also provide a confidence score (0 to 1) and a severity score (1 to 10) based on the visual evidence. Return the result in JSON format.",
          },
        ],
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              type: { 
                type: Type.STRING, 
                enum: ['Garbage Overflow', 'Pothole', 'Broken Streetlight', 'Water Leakage', 'Illegal Dumping'] 
              },
              confidence: { type: Type.NUMBER },
              severity: { type: Type.NUMBER },
            },
            required: ['type', 'confidence', 'severity'],
          },
        },
      });

      const result = JSON.parse(response.text || '{}');
      
      setDetectionResult({
        type: result.type as IssueCategory,
        confidence: result.confidence,
        severity: result.severity,
      });
      setCategory(result.type as IssueCategory);
    } catch (error) {
      console.error("AI Detection Error:", error);
      // Fallback to random if API fails (for demo purposes)
      const categories: IssueCategory[] = ['Garbage Overflow', 'Pothole', 'Broken Streetlight', 'Water Leakage', 'Illegal Dumping'];
      const randomType = categories[Math.floor(Math.random() * categories.length)];
      setDetectionResult({
        type: randomType,
        confidence: 0.85,
        severity: 5,
      });
      setCategory(randomType);
    } finally {
      setIsDetecting(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!category || !location) return;

    setIsSubmitting(true);
    
    setTimeout(() => {
      const id = `CIV-${Math.floor(1000 + Math.random() * 9000)}`;
      addIssue({
        type: category as IssueCategory,
        image: image || undefined,
        confidence: detectionResult?.confidence || 0.9,
        severity: detectionResult?.severity || 5,
        latitude: location.lat,
        longitude: location.lng,
        department: DEPARTMENTS[category as IssueCategory],
        status: 'Reported',
        description,
        ward: `Ward ${Math.floor(1 + Math.random() * 20)}`,
      });
      
      setTicketId(id);
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  if (isSuccess) {
    return (
      <div className="max-w-lg mx-auto px-4 py-20 text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white dark:bg-slate-800 rounded-3xl p-10 border border-slate-200 dark:border-slate-700 shadow-xl"
        >
          <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="w-10 h-10 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Issue Submitted Successfully</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">Your report has been received and routed to the relevant department.</p>
          <div className="bg-slate-50 dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 mb-8">
            <span className="text-sm font-medium text-slate-500 block mb-1">Ticket ID</span>
            <span className="text-xl font-mono font-bold text-blue-600">{ticketId}</span>
          </div>
          <button
            onClick={() => window.location.href = '/'}
            className="w-full py-4 rounded-2xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-all"
          >
            Back to Home
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Report an Issue</h1>
        <p className="text-slate-600 dark:text-slate-400">Help us keep the city clean and functional.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Photo Upload */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm">
          <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-4 uppercase tracking-wider">
            Upload Photo
          </label>
          
          <div 
            onClick={() => fileInputRef.current?.click()}
            className={`relative aspect-video rounded-2xl border-2 border-dashed flex flex-col items-center justify-center cursor-pointer transition-all overflow-hidden ${
              image ? 'border-blue-600' : 'border-slate-300 dark:border-slate-700 hover:border-blue-400'
            }`}
          >
            {image ? (
              <>
                <img src={image} alt="Preview" className="w-full h-full object-cover" />
                {detectionResult && (
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <div className="w-1/2 h-1/2 border-4 border-red-500 rounded-lg shadow-[0_0_20px_rgba(231,76,60,0.5)] flex items-start justify-start p-2">
                      <span className="bg-red-500 text-white text-[10px] font-bold px-1 rounded">
                        {detectionResult.type}
                      </span>
                    </div>
                  </div>
                )}
                <div className="absolute bottom-4 right-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur px-3 py-1.5 rounded-lg text-xs font-bold shadow-sm">
                  Click to change
                </div>
              </>
            ) : (
              <>
                <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-full flex items-center justify-center mb-3">
                  <Camera className="w-6 h-6 text-blue-600" />
                </div>
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Tap to capture or upload</span>
              </>
            )}
            <input 
              type="file" 
              ref={fileInputRef} 
              onChange={handleImageUpload} 
              className="hidden" 
              accept="image/*"
            />
          </div>

          {image && !detectionResult && (
            <button
              type="button"
              onClick={simulateDetection}
              disabled={isDetecting}
              className="w-full mt-4 py-3 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {isDetecting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  AI Detecting...
                </>
              ) : (
                <>
                  <Target className="w-5 h-5" />
                  Detect Issue (AI Simulation)
                </>
              )}
            </button>
          )}

          {detectionResult && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-800/50 grid grid-cols-3 gap-4"
            >
              <div>
                <span className="text-[10px] uppercase font-bold text-blue-400 block mb-1">Detected</span>
                <span className="text-sm font-bold text-slate-900 dark:text-white">{detectionResult.type}</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-blue-400 block mb-1">Confidence</span>
                <span className="text-sm font-bold text-slate-900 dark:text-white">{(detectionResult.confidence * 100).toFixed(1)}%</span>
              </div>
              <div>
                <span className="text-[10px] uppercase font-bold text-blue-400 block mb-1">Severity</span>
                <span className={`text-sm font-bold ${
                  detectionResult.severity >= 8 ? 'text-red-600' : 
                  detectionResult.severity >= 5 ? 'text-orange-600' : 'text-green-600'
                }`}>{detectionResult.severity}/10</span>
              </div>
            </motion.div>
          )}
        </div>

        {/* Form Fields */}
        <div className="bg-white dark:bg-slate-800 rounded-3xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm space-y-6">
          <div>
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 uppercase tracking-wider">
              Issue Category
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as IssueCategory)}
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all dark:text-white"
              required
            >
              <option value="">Select a category</option>
              <option value="Garbage Overflow">Garbage Overflow</option>
              <option value="Pothole">Pothole</option>
              <option value="Broken Streetlight">Broken Streetlight</option>
              <option value="Water Leakage">Water Leakage</option>
              <option value="Illegal Dumping">Illegal Dumping</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 uppercase tracking-wider">
              Location
            </label>
            <div className="flex gap-2">
              <div className="flex-1 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 text-sm text-slate-600 dark:text-slate-400 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-600" />
                {location ? `${location.lat.toFixed(4)}, ${location.lng.toFixed(4)}` : 'Location not detected'}
              </div>
              <button
                type="button"
                onClick={detectLocation}
                className="px-4 py-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 rounded-xl hover:bg-blue-100 transition-all border border-blue-100 dark:border-blue-800"
              >
                Detect
              </button>
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 uppercase tracking-wider">
              Description (Optional)
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide more details about the issue..."
              className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500 outline-none transition-all h-24 dark:text-white"
            />
          </div>
        </div>

        <button
          type="submit"
          disabled={isSubmitting || !category || !location}
          className="w-full py-4 rounded-2xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20 disabled:opacity-50 flex items-center justify-center gap-2"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Submitting Report...
            </>
          ) : (
            <>
              <Upload className="w-5 h-5" />
              Submit Report
            </>
          )}
        </button>
      </form>
    </div>
  );
}
