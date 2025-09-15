import React, { useState } from "react";
import Upload from "./Upload";

function Hero() {
  const [prediction, setPrediction] = useState("");
  const [predictionDetails, setPredictionDetails] = useState(null);
  const [animationKey, setAnimationKey] = useState(0);
  const [isLoading, setIsLoading] = useState(false);

  const handlePrediction = (label, details = null) => {
    setPrediction(label);
    setPredictionDetails(details);
    setAnimationKey(prev => prev + 1);
    setIsLoading(false);
  };

  const handleLoadingStart = () => {
    setIsLoading(true);
  };

  const bins = [
    { 
      label: "paper", 
      image: "./images/paper-bin.png",
      color: "from-blue-400 to-blue-600",
      description: "Newspapers, magazines, cardboard",
      tips: "Remove plastic wrap and tape before recycling"
    },
    { 
      label: "plastic", 
      image: "./images/plastic.png",
      color: "from-yellow-400 to-orange-500",
      description: "Bottles, containers, bags",
      tips: "Clean containers and check recycling codes"
    },
    { 
      label: "metal", 
      image: "./images/metal.png",
      color: "from-gray-400 to-gray-600",
      description: "Cans, foil, metal containers",
      tips: "Rinse cans and remove labels when possible"
    },
    { 
      label: "glass", 
      image: "./images/glass-bin.png",
      color: "from-green-400 to-green-600",
      description: "Bottles, jars, containers",
      tips: "Remove caps and lids before recycling"
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Hero Header */}
      <div className="text-center pt-16 pb-8 px-4">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-800 mb-6">
          Smart Waste
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-600"> Classification</span>
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Upload an image of your waste item and our AI will instantly classify it into the correct recycling category. 
          Help make recycling easier and more accurate!
        </p>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Upload Section */}
          <div className="space-y-6 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
              <div className="text-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-2">Upload Your Waste Item</h2>
                <p className="text-gray-600">Take a photo or drag & drop an image</p>
              </div>
              
              <Upload 
                onPredict={handlePrediction} 
                onLoadingStart={handleLoadingStart}
                isLoading={isLoading}
              />
              
              {isLoading && (
                <div className="mt-6 text-center">
                  <div className="inline-flex items-center space-x-2 text-emerald-600">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-emerald-600"></div>
                    <span className="font-medium">Analyzing your image...</span>
                  </div>
                </div>
              )}
            </div>

            {/* Features Section */}
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Why Use EcoClassify?</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-gray-600">AI-powered accurate classification</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-gray-600">Instant results with confidence scores</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-gray-600">Recycling tips and guidelines</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <span className="text-gray-600">Help reduce environmental impact</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bins Visualization */}
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Recycling Categories</h2>
              <p className="text-gray-600">Click on any category to learn more</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {bins.map((bin, index) => {
                const isHighlighted = prediction && typeof prediction === 'string' && prediction.toLowerCase().includes(bin.label);
                return (
                  <div
                    key={`${index}-${isHighlighted ? animationKey : ""}`}
                    className={`relative group cursor-pointer transition-all duration-500 ease-in-out transform hover:scale-105 ${
                      isHighlighted ? "scale-105 z-10" : ""
                    }`}
                  >
                    <div className={`bg-white rounded-2xl shadow-lg p-6 border-2 transition-all duration-500 min-h-[280px] flex flex-col ${
                      isHighlighted 
                        ? "border-yellow-400 shadow-2xl bg-gradient-to-br from-yellow-50 to-orange-50" 
                        : "border-gray-200 hover:border-gray-300 hover:shadow-xl"
                    }`}>
                      
                      {/* Bin Image */}
                      <div className="text-center mb-4 flex-shrink-0">
                        <div className={`inline-block p-4 rounded-2xl bg-gradient-to-br ${bin.color} ${
                          isHighlighted ? "animate-pulse" : ""
                        }`}>
                          <img
                            src={bin.image}
                            alt={bin.label}
                            className="w-16 h-16 object-contain filter brightness-0 invert"
                          />
                        </div>
                      </div>

                      {/* Bin Info */}
                      <div className="text-center flex-grow flex flex-col">
                        <h3 className="text-lg font-bold text-gray-800 capitalize mb-2">{bin.label}</h3>
                        <p className="text-sm text-gray-600 mb-4 flex-grow">{bin.description}</p>
                        
                        {/* Content that appears when highlighted */}
                        <div className="mt-auto">
                          {isHighlighted && predictionDetails && (
                            <div className="space-y-3">
                              {/* Prediction Details */}
                              <div className="p-3 bg-yellow-100 rounded-lg border border-yellow-200">
                                <h4 className="text-sm font-bold text-yellow-800 mb-2">🎯 Match Details</h4>
                                <div className="text-xs text-yellow-800 space-y-1 text-left">
                                  <p><strong>Area:</strong> {predictionDetails.area_of_waste}</p>
                                  <p><strong>Place:</strong> {predictionDetails.place}</p>
                                  <p><strong>Confidence:</strong> {(predictionDetails.confidence * 100).toFixed(1)}%</p>
                                </div>
                              </div>
                              
                              {/* Recycling Tips */}
                              <div className="p-3 bg-blue-50 rounded-lg border border-blue-200">
                                <p className="text-xs text-blue-800 font-medium">💡 {bin.tips}</p>
                              </div>
                            </div>
                          )}
                          
                          {isHighlighted && !predictionDetails && (
                            <div className="p-3 bg-yellow-100 rounded-lg border border-yellow-200">
                              <p className="text-xs text-yellow-800 font-medium">💡 {bin.tips}</p>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Highlighted Badge */}
                      {isHighlighted && (
                        <div className="absolute -top-2 -right-2 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full text-xs font-bold shadow-lg animate-bounce">
                          Match!
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Stats Section */}
            <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-6 text-white">
              <div className="text-center">
                <h3 className="text-lg font-bold mb-4">Environmental Impact</h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <div className="text-2xl font-bold">94%</div>
                    <div className="text-sm opacity-90">Accuracy Rate</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">10K+</div>
                    <div className="text-sm opacity-90">Items Classified</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold">2.5T</div>
                    <div className="text-sm opacity-90">CO₂ Saved</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Hero;
