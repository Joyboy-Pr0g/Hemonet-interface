"use client";

import { useState, useRef, useEffect } from "react";
import { Upload, Zap, Brain, Activity, Shield, AlertTriangle, CheckCircle, Moon, Sun, Image as ImageIcon, X, BarChart3 } from "lucide-react";

type PredictionResult = {
  model: string;
  prediction: "Hemorrhage" | "Normal";
  confidence: number;
  probability: number;
};

type UploadedImage = {
  id: string;
  file: File;
  preview: string;
  predictions?: {
    resnet50: PredictionResult;
    customCNN: PredictionResult;
  };
  status: "pending" | "processing" | "done";
};

export default function Home() {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Model metrics from your test results
  const modelMetrics = {
    resnet50: {
      accuracy: 93.3,
      precision: 93.3,
      recall: 93.3,
      f1: 93.3,
      auc: 0.964,
      confidentWrong: 1,
    },
    customCNN: {
      accuracy: 90.0,
      precision: 92.9,
      recall: 86.7,
      f1: 89.7,
      auc: 0.929,
      confidentWrong: 0,
    },
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setError(null);

    if (images.length + files.length > 16) {
      setError("Maximum 16 images allowed");
      return;
    }

    const newImages: UploadedImage[] = files.map((file) => ({
      id: Math.random().toString(36).substring(7),
      file,
      preview: URL.createObjectURL(file),
      status: "pending",
    }));

    setImages((prev) => [...prev, ...newImages]);
  };

  const removeImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  const clearAll = () => {
    images.forEach((img) => URL.revokeObjectURL(img.preview));
    setImages([]);
    setShowResults(false);
  };

  const processImages = async () => {
    setIsProcessing(true);
    setError(null);

    const formData = new FormData();
    images.forEach((img) => formData.append("files", img.file));

    try {
      const res = await fetch("http://localhost:8000/predict", {
        method: "POST",
        body: formData,
      });
      if (!res.ok) throw new Error(await res.text());
      const data = await res.json();

      setImages((prev) =>
        prev.map((img, i) => ({
          ...img,
          status: "done",
          predictions: {
            resnet50: {
              model: "ResNet50",
              prediction: data.results[i].resnet50.prediction,
              confidence: data.results[i].resnet50.confidence,
              probability: data.results[i].resnet50.probability,
            },
            customCNN: {
              model: "CustomCNN",
              prediction: data.results[i].customcnn.prediction,
              confidence: data.results[i].customcnn.confidence,
              probability: data.results[i].customcnn.probability,
            },
          },
        }))
      );
      setShowResults(true);
    } catch {
      setError("Cannot connect to prediction server. Make sure uvicorn is running on port 8000.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 dark:bg-zinc-950 bg-gray-50`}>
      {/* Header */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-zinc-950/80 border-b border-gray-200 dark:border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Brain className="size-8 text-emerald-600 dark:text-emerald-500" />
            <div>
              <h1 className="text-2xl font-bold tracking-tight bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
                HemoNet
              </h1>
              <p className="text-xs text-gray-500 dark:text-gray-400">Intracranial Hemorrhage Detection</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8 space-y-8">
        {/* Hero / Introduction Section */}
        <div className="rounded-2xl bg-gradient-to-br from-emerald-600/10 via-teal-600/5 to-transparent dark:from-emerald-500/10 dark:via-teal-500/5 p-8 border border-gray-200 dark:border-white/10">
          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <div className="flex-1 space-y-4">
              <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400">
                <Activity className="size-5" />
                <span className="text-sm font-medium">AI-Powered Diagnosis</span>
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
                Detect Brain Hemorrhages<br />
                <span className="bg-gradient-to-r from-emerald-600 to-teal-600 dark:from-emerald-400 dark:to-teal-400 bg-clip-text text-transparent">
                  with 93.3% Accuracy
                </span>
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed max-w-2xl">
                HemoNet compares two state-of-the-art deep learning models — <strong className="text-emerald-600 dark:text-emerald-400">ResNet50</strong> (Transfer Learning)
                and a <strong className="text-emerald-600 dark:text-emerald-400">Custom CNN</strong> — to help radiologists identify intracranial hemorrhages
                from head CT scans. Our models are trained on a balanced dataset and validated on real clinical images.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 dark:bg-emerald-500/10">
                  <CheckCircle className="size-4 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">93.3% Accuracy</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-50 dark:bg-blue-500/10">
                  <Shield className="size-4 text-blue-600 dark:text-blue-400" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">0.964 AUC</span>
                </div>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-50 dark:bg-purple-500/10">
                  <Zap className="size-4 text-purple-600 dark:text-purple-400" />
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Real-time Inference</span>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="lg:w-80 w-full grid grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">93.3%</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">ResNet50 Accuracy</p>
              </div>
              <div className="p-4 rounded-xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">90.0%</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">Custom CNN Accuracy</p>
              </div>
              <div className="col-span-2 p-4 rounded-xl bg-emerald-50 dark:bg-emerald-500/5 border border-emerald-200 dark:border-emerald-500/20">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="size-4 text-amber-600 dark:text-amber-400" />
                  <p className="text-xs text-gray-600 dark:text-gray-300">
                    <strong className="text-amber-600 dark:text-amber-400">Note:</strong> ResNet50 has 1 high-confidence error. Custom CNN is safer — all errors are low-confidence.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Model Comparison Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* ResNet50 Card */}
          <div className="rounded-xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-emerald-100 dark:bg-emerald-500/20">
                  <Brain className="size-5 text-emerald-600 dark:text-emerald-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">ResNet50</h3>
              </div>
              <span className="px-2 py-1 text-xs rounded-full bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300">
                Transfer Learning
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div><p className="text-2xl font-bold text-gray-900 dark:text-white">{modelMetrics.resnet50.accuracy}%</p><p className="text-xs text-gray-500">Accuracy</p></div>
              <div><p className="text-2xl font-bold text-gray-900 dark:text-white">{modelMetrics.resnet50.precision}%</p><p className="text-xs text-gray-500">Precision</p></div>
              <div><p className="text-2xl font-bold text-gray-900 dark:text-white">{modelMetrics.resnet50.recall}%</p><p className="text-xs text-gray-500">Recall</p></div>
              <div><p className="text-2xl font-bold text-gray-900 dark:text-white">{modelMetrics.resnet50.f1}%</p><p className="text-xs text-gray-500">F1 Score</p></div>
            </div>
            <div className="pt-3 border-t border-gray-200 dark:border-white/10">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">AUC-ROC</span>
                <span className="font-mono font-bold text-gray-900 dark:text-white">{modelMetrics.resnet50.auc}</span>
              </div>
              <div className="flex items-center justify-between text-sm mt-1">
                <span className="text-gray-500 dark:text-gray-400">High-confidence errors</span>
                <span className={`font-mono font-bold ${modelMetrics.resnet50.confidentWrong > 0 ? "text-red-500" : "text-green-500"}`}>
                  {modelMetrics.resnet50.confidentWrong}
                </span>
              </div>
            </div>
          </div>

          {/* Custom CNN Card */}
          <div className="rounded-xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 p-6 hover:shadow-lg transition">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="p-2 rounded-lg bg-blue-100 dark:bg-blue-500/20">
                  <Zap className="size-5 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Custom CNN</h3>
              </div>
              <span className="px-2 py-1 text-xs rounded-full bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300">
                From Scratch
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div><p className="text-2xl font-bold text-gray-900 dark:text-white">{modelMetrics.customCNN.accuracy}%</p><p className="text-xs text-gray-500">Accuracy</p></div>
              <div><p className="text-2xl font-bold text-gray-900 dark:text-white">{modelMetrics.customCNN.precision}%</p><p className="text-xs text-gray-500">Precision</p></div>
              <div><p className="text-2xl font-bold text-gray-900 dark:text-white">{modelMetrics.customCNN.recall}%</p><p className="text-xs text-gray-500">Recall</p></div>
              <div><p className="text-2xl font-bold text-gray-900 dark:text-white">{modelMetrics.customCNN.f1}%</p><p className="text-xs text-gray-500">F1 Score</p></div>
            </div>
            <div className="pt-3 border-t border-gray-200 dark:border-white/10">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500 dark:text-gray-400">AUC-ROC</span>
                <span className="font-mono font-bold text-gray-900 dark:text-white">{modelMetrics.customCNN.auc}</span>
              </div>
              <div className="flex items-center justify-between text-sm mt-1">
                <span className="text-gray-500 dark:text-gray-400">High-confidence errors</span>
                <span className="font-mono font-bold text-green-500">0 ✓</span>
              </div>
            </div>
          </div>
        </div>

        {/* Upload Section */}
        <div className="rounded-xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 p-6">
          <div className="flex items-center justify-between flex-wrap gap-4 mb-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Upload CT Scans</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">Upload up to 16 DICOM or PNG images for analysis</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-medium transition cursor-pointer"
              >
                <Upload className="size-4" /> Select Images
              </button>
              {images.length > 0 && (
                <button
                  onClick={clearAll}
                  className="px-4 py-2 rounded-lg border border-gray-300 dark:border-white/20 hover:bg-gray-100 dark:hover:bg-white/10 transition cursor-pointer text-gray-700 dark:text-gray-300"
                >
                  Clear All
                </button>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileUpload}
                className="hidden"
              />
            </div>
          </div>

          {/* Image Grid */}
          {images.length > 0 && (
            <>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4 mb-6">
                {images.map((img) => (
                  <div key={img.id} className="relative group">
                    <div className="relative rounded-lg overflow-hidden border border-gray-200 dark:border-white/10 bg-gray-100 dark:bg-white/5 aspect-square">
                      <img src={img.preview} alt="CT scan" className="w-full h-full object-cover" />
                      {img.status === "processing" && (
                        <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                          <div className="animate-spin rounded-full size-6 border-2 border-white border-t-transparent" />
                        </div>
                      )}
                      {img.predictions && (
                        <div className={`absolute bottom-0 left-0 right-0 p-1 text-center text-xs font-bold ${img.predictions.resnet50.prediction === "Hemorrhage" ? "bg-red-500/90" : "bg-emerald-500/90"} text-white`}>
                          {img.predictions.resnet50.prediction}
                        </div>
                      )}
                      <button
                        onClick={() => removeImage(img.id)}
                        className="absolute top-1 right-1 p-1 rounded-full bg-black/50 hover:bg-black/70 text-white opacity-0 group-hover:opacity-100 transition"
                      >
                        <X className="size-3" />
                      </button>
                    </div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 truncate mt-1">{img.file.name}</p>
                  </div>
                ))}
              </div>

              {error && (
                <p className="text-sm text-red-500 mb-4">{error}</p>
              )}

              <button
                onClick={processImages}
                disabled={isProcessing || images.some((i) => i.status === "processing")}
                className="w-full py-3 rounded-lg bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-semibold transition disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isProcessing ? "Processing..." : "Analyze Images"}
              </button>
            </>
          )}
        </div>

        {/* Results Section */}
        {showResults && images.some((i) => i.predictions) && (
          <div className="rounded-xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 p-6">
            <div className="flex items-center gap-2 mb-6">
              <BarChart3 className="size-5 text-emerald-600 dark:text-emerald-400" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white">Analysis Results</h3>
            </div>

            {/* Summary Stats */}
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="p-4 rounded-lg bg-emerald-50 dark:bg-emerald-500/10">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {images.filter((i) => i.predictions?.resnet50.prediction === "Hemorrhage").length}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Detected by ResNet50</p>
              </div>
              <div className="p-4 rounded-lg bg-blue-50 dark:bg-blue-500/10">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {images.filter((i) => i.predictions?.customCNN.prediction === "Hemorrhage").length}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Detected by Custom CNN</p>
              </div>
              <div className="p-4 rounded-lg bg-amber-50 dark:bg-amber-500/10">
                <p className="text-2xl font-bold text-gray-900 dark:text-white">
                  {images.filter((i) => i.predictions?.resnet50.prediction !== i.predictions?.customCNN.prediction).length}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Disagreements</p>
              </div>
            </div>

            {/* Detailed Results Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b border-gray-200 dark:border-white/10">
                  <tr>
                    <th className="text-left py-3 px-2 text-gray-500 dark:text-gray-400">Image</th>
                    <th className="text-left py-3 px-2 text-gray-500 dark:text-gray-400">ResNet50</th>
                    <th className="text-left py-3 px-2 text-gray-500 dark:text-gray-400">Confidence</th>
                    <th className="text-left py-3 px-2 text-gray-500 dark:text-gray-400">Custom CNN</th>
                    <th className="text-left py-3 px-2 text-gray-500 dark:text-gray-400">Confidence</th>
                  </tr>
                </thead>
                <tbody>
                  {images.filter((i) => i.predictions).map((img) => (
                    <tr key={img.id} className="border-b border-gray-100 dark:border-white/5">
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-2">
                          <img src={img.preview} alt="" className="size-8 rounded object-cover" />
                          <span className="truncate max-w-[150px] text-gray-700 dark:text-gray-300">{img.file.name}</span>
                        </div>
                      </td>
                      <td className="py-3 px-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${img.predictions!.resnet50.prediction === "Hemorrhage" ? "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300" : "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"}`}>
                          {img.predictions!.resnet50.prediction}
                        </span>
                      </td>
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
                            <div className="h-full rounded-full bg-emerald-500" style={{ width: `${(img.predictions!.resnet50.confidence * 100)}%` }} />
                          </div>
                          <span className="text-xs font-mono text-gray-600 dark:text-gray-400">{Math.round(img.predictions!.resnet50.confidence * 100)}%</span>
                        </div>
                      </td>
                      <td className="py-3 px-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${img.predictions!.customCNN.prediction === "Hemorrhage" ? "bg-red-100 text-red-700 dark:bg-red-500/20 dark:text-red-300" : "bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300"}`}>
                          {img.predictions!.customCNN.prediction}
                        </span>
                      </td>
                      <td className="py-3 px-2">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 h-1.5 rounded-full bg-gray-200 dark:bg-white/10 overflow-hidden">
                            <div className="h-full rounded-full bg-blue-500" style={{ width: `${(img.predictions!.customCNN.confidence * 100)}%` }} />
                          </div>
                          <span className="text-xs font-mono text-gray-600 dark:text-gray-400">{Math.round(img.predictions!.customCNN.confidence * 100)}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-white/10 mt-12 py-6 text-center text-sm text-gray-500 dark:text-gray-400">
        <p>HemoNet — AI-powered Intracranial Hemorrhage Detection | ResNet50 vs Custom CNN</p>
        <p className="text-xs mt-1">For research purposes only. Not for clinical diagnosis without radiologist review.</p>
      </footer>
    </div>
  );
}