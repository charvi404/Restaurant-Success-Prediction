import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { ArrowLeft, Database, Brain, Map, TrendingUp } from 'lucide-react';

const AboutPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-8">
      <div className="container mx-auto px-6 max-w-5xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            data-testid="back-home-btn"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-4xl font-bold text-gray-900" style={{fontFamily: 'Space Grotesk, sans-serif'}} data-testid="about-title">
            About RestoPredict
          </h1>
        </div>

        {/* Overview */}
        <Card className="bg-white/80 backdrop-blur-sm shadow-xl mb-8" data-testid="overview-card">
          <CardHeader>
            <CardTitle style={{fontFamily: 'Space Grotesk, sans-serif'}}>Project Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 leading-relaxed mb-4" style={{fontFamily: 'Inter, sans-serif'}}>
              RestoPredict is an AI-powered platform designed to help restaurant owners and entrepreneurs make data-driven decisions about restaurant locations. Using advanced machine learning and artificial intelligence, we analyze multiple factors to predict the success probability of a restaurant at a given location.
            </p>
            <p className="text-gray-700 leading-relaxed" style={{fontFamily: 'Inter, sans-serif'}}>
              Our platform combines the power of neural networks trained on real-world restaurant data with natural language insights from Google's Gemini AI to provide comprehensive business intelligence.
            </p>
          </CardContent>
        </Card>

        {/* Technical Architecture */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <Card className="bg-white/80 backdrop-blur-sm shadow-xl" data-testid="tech-stack-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                <Brain className="w-5 h-5 text-emerald-600" />
                Technology Stack
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-700" style={{fontFamily: 'Inter, sans-serif'}}>
                <li><strong>Frontend:</strong> React + Vite + TailwindCSS</li>
                <li><strong>Backend:</strong> Python Flask</li>
                <li><strong>ML Framework:</strong> TensorFlow + Keras</li>
                <li><strong>AI Integration:</strong> Google Gemini API</li>
                <li><strong>Visualization:</strong> Recharts + Leaflet</li>
                <li><strong>Data Processing:</strong> scikit-learn + pandas</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white/80 backdrop-blur-sm shadow-xl" data-testid="ml-model-card">
            <CardHeader>
              <CardTitle className="flex items-center gap-2" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
                <TrendingUp className="w-5 h-5 text-teal-600" />
                ML Model
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2 text-sm text-gray-700" style={{fontFamily: 'Inter, sans-serif'}}>
                <li><strong>Type:</strong> Artificial Neural Network (ANN)</li>
                <li><strong>Architecture:</strong> Multi-layer regression model</li>
                <li><strong>Input Features:</strong> 13 restaurant attributes</li>
                <li><strong>Output:</strong> Success probability (0-1)</li>
                <li><strong>Preprocessing:</strong> StandardScaler normalization</li>
                <li><strong>Activation:</strong> ReLU + Sigmoid</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Dataset Information */}
        <Card className="bg-white/80 backdrop-blur-sm shadow-xl mb-8" data-testid="dataset-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
              <Database className="w-5 h-5 text-cyan-600" />
              Dataset Information
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4" style={{fontFamily: 'Inter, sans-serif'}}>
              Our model is trained on comprehensive restaurant data from Pune, India, covering multiple areas and restaurant types. The dataset includes:
            </p>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-gray-700" style={{fontFamily: 'Inter, sans-serif'}}>
              <div>
                <h4 className="font-semibold mb-2">Key Features:</h4>
                <ul className="list-disc list-inside space-y-1">
                  <li>Property size and monthly rent</li>
                  <li>Competitor density</li>
                  <li>Customer spending patterns</li>
                  <li>Location proximity scores</li>
                  <li>Footfall metrics (weekday/weekend/evening)</li>
                  <li>Rent affordability ratio</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-2">Coverage:</h4>
                <ul className="list-disc list-inside space-y-1">
                  <li>10 major areas in Pune</li>
                  <li>7 restaurant types</li>
                  <li>Multiple price segments</li>
                  <li>Diverse location characteristics</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Features */}
        <Card className="bg-white/80 backdrop-blur-sm shadow-xl" data-testid="features-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2" style={{fontFamily: 'Space Grotesk, sans-serif'}}>
              <Map className="w-5 h-5 text-emerald-600" />
              Key Features
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">AI-Powered Predictions</h4>
                <p className="text-sm text-gray-600" style={{fontFamily: 'Inter, sans-serif'}}>
                  Deep learning model analyzes 13 key factors to predict restaurant success probability with high accuracy.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">Natural Language Insights</h4>
                <p className="text-sm text-gray-600" style={{fontFamily: 'Inter, sans-serif'}}>
                  Gemini AI generates human-readable explanations for each prediction, highlighting key success factors.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">Interactive Visualization</h4>
                <p className="text-sm text-gray-600" style={{fontFamily: 'Inter, sans-serif'}}>
                  Leaflet-powered maps show area-wise success rates with color-coded markers for easy comparison.
                </p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-1">Comprehensive Analysis</h4>
                <p className="text-sm text-gray-600" style={{fontFamily: 'Inter, sans-serif'}}>
                  Consider multiple factors including location, competition, customer behavior, and operational costs.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* CTA */}
        <div className="text-center mt-8">
          <Button 
            size="lg" 
            onClick={() => navigate('/predict')}
            className="bg-emerald-600 hover:bg-emerald-700 text-lg px-8 py-6 rounded-full"
            data-testid="try-now-btn"
          >
            Try the Predictor Now
          </Button>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
