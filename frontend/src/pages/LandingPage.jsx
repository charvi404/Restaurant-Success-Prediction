import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { TrendingUp, MapPin, Brain } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50">
      {/* Header */}
      <header className="container mx-auto px-6 py-6">
        <nav className="flex justify-between items-center">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-8 h-8 text-emerald-600" />
            <span className="text-2xl font-bold text-gray-800" style={{fontFamily: 'Space Grotesk, sans-serif'}}>RestoPredict</span>
          </div>
          <div className="flex gap-4">
            <Button 
              variant="ghost" 
              onClick={() => navigate('/about')}
              className="text-gray-700"
              data-testid="nav-about-btn"
            >
              About
            </Button>
            <Button 
              onClick={() => navigate('/predict')}
              className="bg-emerald-600 hover:bg-emerald-700"
              data-testid="nav-predict-btn"
            >
              Get Started
            </Button>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="container mx-auto px-6 py-20">
        <div className="text-center max-w-4xl mx-auto">
          <h1 
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-6"
            style={{fontFamily: 'Space Grotesk, sans-serif'}}
            data-testid="hero-title"
          >
            Predict Restaurant Success with AI
          </h1>
          <p 
            className="text-lg sm:text-xl text-gray-600 mb-12 max-w-2xl mx-auto"
            style={{fontFamily: 'Inter, sans-serif'}}
            data-testid="hero-subtitle"
          >
            Make data-driven decisions for your restaurant location using advanced machine learning and AI-powered insights
          </p>
          <Button 
            size="lg" 
            onClick={() => navigate('/predict')}
            className="bg-emerald-600 hover:bg-emerald-700 text-lg px-8 py-6 rounded-full shadow-lg hover:shadow-xl transition-all"
            data-testid="hero-cta-btn"
          >
            Start Prediction
          </Button>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mt-24">
          <div className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl shadow-md hover:shadow-xl transition-all" data-testid="feature-ai-predictions">
            <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center mb-4">
              <Brain className="w-8 h-8 text-emerald-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3" style={{fontFamily: 'Space Grotesk, sans-serif'}}>AI-Powered Predictions</h3>
            <p className="text-gray-600" style={{fontFamily: 'Inter, sans-serif'}}>Advanced neural network trained on real restaurant data to predict success probability</p>
          </div>

          <div className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl shadow-md hover:shadow-xl transition-all" data-testid="feature-map-insights">
            <div className="w-14 h-14 bg-teal-100 rounded-xl flex items-center justify-center mb-4">
              <MapPin className="w-8 h-8 text-teal-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Interactive Map Insights</h3>
            <p className="text-gray-600" style={{fontFamily: 'Inter, sans-serif'}}>Visualize success rates across different areas with color-coded map markers</p>
          </div>

          <div className="bg-white/70 backdrop-blur-sm p-8 rounded-2xl shadow-md hover:shadow-xl transition-all" data-testid="feature-business-insights">
            <div className="w-14 h-14 bg-cyan-100 rounded-xl flex items-center justify-center mb-4">
              <TrendingUp className="w-8 h-8 text-cyan-600" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-3" style={{fontFamily: 'Space Grotesk, sans-serif'}}>Business Insights</h3>
            <p className="text-gray-600" style={{fontFamily: 'Inter, sans-serif'}}>Get natural-language explanations powered by Gemini AI for every prediction</p>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LandingPage;
