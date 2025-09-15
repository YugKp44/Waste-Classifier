import React, { useState } from 'react';

function Upload({ onPredict, onLoadingStart, isLoading }) {
  const [image, setImage] = useState(null);
  const [result, setResult] = useState(null);
  const [dragActive, setDragActive] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);

  const handleImageChange = (file) => {
    setImage(file);
    setResult(null);
    
    // Create preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setImagePreview(e.target.result);
    };
    reader.readAsDataURL(file);
  };

  const handleFileInput = (e) => {
    const file = e.target.files[0];
    if (file) {
      handleImageChange(file);
    }
  };

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleImageChange(e.dataTransfer.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!image || isLoading) return;

    const formData = new FormData();
    formData.append("image", image);

    if (onLoadingStart) {
      onLoadingStart();
    }

    try {
      const response = await fetch("http://localhost:5000/predict", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status} ${response.statusText}`);
      }

      const data = await response.json();
      setResult(data);

      // Send prediction up to Hero only if prediction exists and is valid
      if (onPredict && data && data.prediction && typeof data.prediction === 'string') {
        onPredict(data.prediction, data);
      }
    } catch (error) {
      console.error("Prediction error:", error);
      setResult({ error: "Failed to get prediction. Please check if the server is running." });
      
      // Reset prediction on error
      if (onPredict) {
        onPredict("");
      }
    }
  };

  const clearImage = () => {
    setImage(null);
    setImagePreview(null);
    setResult(null);
    if (onPredict) {
      onPredict("");
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Upload Area */}
      <div
        className={`relative border-2 border-dashed rounded-2xl p-8 text-center transition-all duration-300 ${
          dragActive 
            ? 'border-emerald-500 bg-emerald-50' 
            : imagePreview 
              ? 'border-gray-300 bg-gray-50' 
              : 'border-gray-300 hover:border-emerald-400 hover:bg-emerald-50'
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        {imagePreview ? (
          /* Image Preview */
          <div className="space-y-4">
            <div className="relative inline-block">
              <img 
                src={imagePreview} 
                alt="Preview" 
                className="max-w-full max-h-64 rounded-lg shadow-md"
              />
              <button
                onClick={clearImage}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center hover:bg-red-600 transition-colors duration-200 shadow-lg"
              >
                ×
              </button>
            </div>
            <div>
              <p className="text-sm text-gray-600 mb-4">{image?.name}</p>
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className={`px-8 py-3 rounded-xl font-semibold transition-all duration-200 ${
                  isLoading
                    ? 'bg-gray-400 text-white cursor-not-allowed'
                    : 'bg-emerald-500 hover:bg-emerald-600 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-1'
                }`}
              >
                {isLoading ? (
                  <div className="flex items-center space-x-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Analyzing...</span>
                  </div>
                ) : (
                  <div className="flex items-center space-x-2">
                    <img src="./images/search.png" alt="Classify" className="h-5 w-5" />
                    <span>Classify Waste</span>
                  </div>
                )}
              </button>
            </div>
          </div>
        ) : (
          /* Upload Prompt */
          <div className="space-y-4">
            <div className="text-6xl text-gray-400">
              📷
            </div>
            <div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                Upload Waste Image
              </h3>
              <p className="text-gray-500 mb-6">
                Drag and drop your image here, or click to browse
              </p>
            </div>
            
            <div className="space-y-3">
              <input
                type="file"
                onChange={handleFileInput}
                accept=".png,.jpg,.jpeg"
                className="hidden"
                id="file-upload"
              />
              <label
                htmlFor="file-upload"
                className="inline-block px-6 py-3 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold rounded-xl cursor-pointer transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Choose File
              </label>
              
              <div className="text-xs text-gray-400 space-y-1">
                <p>Supported formats: PNG, JPG, JPEG</p>
                <p>Maximum file size: 15MB</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Results Section */}
      {result && (
        <div className="mt-6">
          {result.error ? (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4">
              <div className="flex items-center space-x-2">
                <span className="text-red-500 text-xl">⚠️</span>
                <div>
                  <h3 className="text-lg font-semibold text-red-700">Error</h3>
                  <p className="text-red-600">{result.error}</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-green-50 border border-green-200 rounded-xl p-6">
              <div className="text-center space-y-4">
                <div className="text-4xl">✅</div>
                <div>
                  <h3 className="text-xl font-bold text-green-800 capitalize mb-4">
                    Classification: {result.prediction}
                  </h3>
                  
                  {/* Main Classification Info */}
                  <div className="mb-4">
                    <p className="text-green-700 font-medium mb-2">
                      Confidence: {(result.confidence * 100).toFixed(1)}%
                    </p>
                    <div className="w-full bg-green-200 rounded-full h-2">
                      <div 
                        className="bg-green-500 h-2 rounded-full transition-all duration-1000 ease-out"
                        style={{ width: `${(result.confidence * 100)}%` }}
                      ></div>
                    </div>
                  </div>

                  {/* Additional Classification Details */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                    {/* Area of Waste */}
                    <div className="bg-white rounded-lg p-4 border border-green-200">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-lg">🏠</span>
                        <h4 className="font-semibold text-gray-800">Area of Waste</h4>
                      </div>
                      <p className="text-green-700 capitalize font-medium">
                        {result.area_of_waste || 'Unknown'}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        Most likely location where this waste was generated
                      </p>
                    </div>

                    {/* Place Type */}
                    <div className="bg-white rounded-lg p-4 border border-green-200">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className="text-lg">
                          {result.place === 'public' ? '🏢' : '🏡'}
                        </span>
                        <h4 className="font-semibold text-gray-800">Place Type</h4>
                      </div>
                      <p className="text-green-700 capitalize font-medium">
                        {result.place || 'Unknown'}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {result.place === 'public' 
                          ? 'Likely from public/commercial area' 
                          : 'Likely from private/residential area'
                        }
                      </p>
                    </div>
                  </div>

                  {/* Classification Summary */}
                  <div className="mt-6 p-4 bg-green-100 rounded-lg border border-green-300">
                    <h4 className="font-semibold text-green-800 mb-2">📋 Classification Summary</h4>
                    <div className="text-sm text-green-700 space-y-1">
                      <p><strong>Type:</strong> {result.prediction}</p>
                      <p><strong>Area:</strong> {result.area_of_waste}</p>
                      <p><strong>Place:</strong> {result.place}</p>
                      <p><strong>Accuracy:</strong> {(result.confidence * 100).toFixed(1)}%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
export default Upload;
