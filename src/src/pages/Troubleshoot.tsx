import { useState, useRef } from "react";
import { Camera, Send, X } from "lucide-react";
import { troubleshootCandle } from "../services/gemini";
import { useStore } from "../store";

export default function Troubleshoot() {
  const { currentRecipe } = useStore();
  const [input, setInput] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string>("");
  const [loading, setLoading] = useState(false);
  const [diagnosis, setDiagnosis] = useState("");
  const [error, setError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    if (!file.type.startsWith("image/")) {
      setError("Please upload an image file");
      return;
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      setError("Image must be smaller than 5MB");
      return;
    }

    setImageFile(file);
    setError("");

    // Create preview
    const reader = new FileReader();
    reader.onloadend = () => {
      setImagePreview(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveImage = () => {
    setImageFile(null);
    setImagePreview("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleCameraClick = () => {
    fileInputRef.current?.click();
  };

  const handleSend = async () => {
    if (!input.trim() && !imageFile) {
      setError("Please provide a description or upload an image");
      return;
    }

    setLoading(true);
    setError("");
    setDiagnosis("");

    try {
      const result = await troubleshootCandle(
        input,
        currentRecipe,
        imageFile || undefined
      );

      setDiagnosis(result);

      // Clear input and image after successful send
      setInput("");
      setImageFile(null);
      setImagePreview("");
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to get diagnosis");
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="page-container troubleshoot-page">
      <div className="page-header">
        <h1 className="page-title">Troubleshoot Candle Issues</h1>
        <p className="page-subtitle">
          Upload a photo or describe the problem, and our AI will help diagnose and fix it.
        </p>
      </div>

      {currentRecipe && (
        <div className="info-box">
          <p className="info-text">
            <strong>Active Recipe:</strong> {currentRecipe.name} ({currentRecipe.waxType}, {currentRecipe.scentName})
          </p>
        </div>
      )}

      {/* Error Display */}
      {error && (
        <div className="alert alert-error mb-4">
          <span className="alert-icon">⚠️</span>
          <span className="alert-text">{error}</span>
        </div>
      )}

      {/* Diagnosis Result */}
      {diagnosis && (
        <div className="diagnosis-result mb-6">
          <h2 className="diagnosis-title">Diagnosis & Solution</h2>
          <div className="diagnosis-content">
            <p className="diagnosis-text whitespace-pre-wrap">{diagnosis}</p>
          </div>
        </div>
      )}

      {/* Common Issues */}
      <section className="common-issues mb-6">
        <h2 className="section-title">Common Issues</h2>
        <div className="issues-grid">
          <div
            className="issue-card cursor-pointer"
            onClick={() => setInput("My candle is tunneling down the middle")}
          >
            <h3 className="issue-title">Tunneling</h3>
            <p className="issue-description">
              Candle burns down the center, leaving wax on sides
            </p>
          </div>
          <div
            className="issue-card cursor-pointer"
            onClick={() => setInput("My candle has sinkholes or dips")}
          >
            <h3 className="issue-title">Sinkholes</h3>
            <p className="issue-description">Depressions or holes in the wax surface</p>
          </div>
          <div
            className="issue-card cursor-pointer"
            onClick={() => setInput("My candle has cracks on the surface")}
          >
            <h3 className="issue-title">Cracking</h3>
            <p className="issue-description">
              Cracks appear on top or sides of candle
            </p>
          </div>
          <div
            className="issue-card cursor-pointer"
            onClick={() => setInput("My candle is sweating or has wet spots")}
          >
            <h3 className="issue-title">Sweating/Wet Spots</h3>
            <p className="issue-description">
              Oil beads on surface or dark patches in wax
            </p>
          </div>
        </div>
      </section>

      {/* Chat Input Area */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="max-w-4xl mx-auto">
          {/* Image Preview Thumbnail */}
          {imagePreview && (
            <div className="mb-3 flex items-start gap-2">
              <div className="relative inline-block">
                <img
                  src={imagePreview}
                  alt="Selected candle"
                  className="h-20 w-20 object-cover rounded-lg border-2 border-gray-300"
                />
                <button
                  type="button"
                  onClick={handleRemoveImage}
                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                  title="Remove image"
                >
                  <X size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Hidden File Input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            capture="environment"
            onChange={handleImageSelect}
            className="hidden"
          />

          {/* Input Bar */}
          <div className="flex items-end gap-2">
            <div className="flex-1 relative">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Describe the problem with your candle..."
                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                rows={1}
                maxLength={1000}
                disabled={loading}
                style={{ minHeight: "48px", maxHeight: "120px" }}
              />
            </div>

            {/* Camera Button */}
            <button
              type="button"
              onClick={handleCameraClick}
              disabled={loading}
              className="p-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title="Upload image"
            >
              <Camera size={24} />
            </button>

            {/* Send Button */}
            <button
              type="button"
              onClick={handleSend}
              disabled={loading || (!input.trim() && !imageFile)}
              className="p-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title="Send message"
            >
              {loading ? (
                <span className="inline-block w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              ) : (
                <Send size={24} />
              )}
            </button>
          </div>

          <p className="text-xs text-gray-500 mt-2">
            {input.length}/1000 characters
          </p>
        </div>
      </div>

      {/* Spacer to prevent content from being hidden behind fixed input */}
      <div className="h-40"></div>
    </div>
  );
}
