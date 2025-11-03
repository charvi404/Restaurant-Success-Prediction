import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Progress } from '../components/ui/progress';
import { ArrowLeft, TrendingUp, Loader2, MapPin } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const PredictionPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [areas, setAreas] = useState([]);
  const [restaurantTypes, setRestaurantTypes] = useState([]);
  const [prediction, setPrediction] = useState(null);
  
  const [formData, setFormData] = useState({
    property_size_sqft: 1800,
    monthly_rent: 55000,
    competitor_density: 7,
    avg_customer_spending: 850,
    office_proximity: 7,
    residential_proximity: 8,
    event_frequency: 4,
    weekday_footfall: 120,
    weekend_footfall: 200,
    evening_footfall: 150,
    rent_affordability_ratio: 0.25,
    area_encoded: 0,
    restaurant_type_encoded: 0
  });

  useEffect(() => {
    fetchAreas();
  }, []);

  const fetchAreas = async () => {
    try {
      const response = await axios.get(`${API}/areas`);
      setAreas(response.data.areas || []);
      setRestaurantTypes(response.data.restaurant_types || []);
    } catch (error) {
      console.error('Error fetching areas:', error);
      toast.error('Failed to load area data');
    }
  };

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: parseFloat(value) || 0 }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setPrediction(null);

    try {
      const response = await axios.post(`${API}/predict`, formData);
      setPrediction(response.data);
      toast.success('Prediction generated successfully!');
    } catch (error) {
      console.error('Prediction error:', error);
      toast.error(error.response?.data?.error || 'Failed to generate prediction');
    } finally {
      setLoading(false);
    }
  };

  const getSuccessColor = (prob) => {
    if (prob >= 0.7) return 'text-emerald-600';
    if (prob >= 0.4) return 'text-amber-600';
    return 'text-red-600';
  };

  const getProgressColor = (prob) => {
    if (prob >= 0.7) return 'bg-emerald-600';
    if (prob >= 0.4) return 'bg-amber-600';
    return 'bg-red-600';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-8">
      <div className="container mx-auto px-6 max-w-6xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            data-testid="back-to-home-btn"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-4xl font-bold text-gray-900" style={{fontFamily: 'Space Grotesk, sans-serif'}} data-testid="page-title">
            Restaurant Success Predictor
          </h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Form */}
          <Card className="bg-white/80 backdrop-blur-sm shadow-xl" data-testid="prediction-form-card">
            <CardHeader>
              <CardTitle style={{fontFamily: 'Space Grotesk, sans-serif'}}>Enter Restaurant Details</CardTitle>
              <CardDescription>Fill in the information about your restaurant location</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Area Selection */}
                <div>
                  <Label htmlFor="area">Area</Label>
                  <Select 
                    value={formData.area_encoded.toString()} 
                    onValueChange={(value) => handleInputChange('area_encoded', value)}
                  >
                    <SelectTrigger data-testid="area-select">
                      <SelectValue placeholder="Select area" />
                    </SelectTrigger>
                    <SelectContent>
                      {areas.map((area, idx) => (
                        <SelectItem key={idx} value={idx.toString()} data-testid={`area-option-${idx}`}>{area}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Restaurant Type */}
                <div>
                  <Label htmlFor="type">Restaurant Type</Label>
                  <Select 
                    value={formData.restaurant_type_encoded.toString()} 
                    onValueChange={(value) => handleInputChange('restaurant_type_encoded', value)}
                  >
                    <SelectTrigger data-testid="restaurant-type-select">
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      {restaurantTypes.map((type, idx) => (
                        <SelectItem key={idx} value={idx.toString()} data-testid={`type-option-${idx}`}>{type}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Numeric Inputs - Grid Layout */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="property_size">Property Size (sqft)</Label>
                    <Input
                      id="property_size"
                      type="number"
                      value={formData.property_size_sqft}
                      onChange={(e) => handleInputChange('property_size_sqft', e.target.value)}
                      data-testid="property-size-input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="monthly_rent">Monthly Rent (₹)</Label>
                    <Input
                      id="monthly_rent"
                      type="number"
                      value={formData.monthly_rent}
                      onChange={(e) => handleInputChange('monthly_rent', e.target.value)}
                      data-testid="monthly-rent-input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="competitor_density">Competitor Density</Label>
                    <Input
                      id="competitor_density"
                      type="number"
                      value={formData.competitor_density}
                      onChange={(e) => handleInputChange('competitor_density', e.target.value)}
                      data-testid="competitor-density-input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="customer_spending">Avg Customer Spending (₹)</Label>
                    <Input
                      id="customer_spending"
                      type="number"
                      value={formData.avg_customer_spending}
                      onChange={(e) => handleInputChange('avg_customer_spending', e.target.value)}
                      data-testid="customer-spending-input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="office_proximity">Office Proximity (0-10)</Label>
                    <Input
                      id="office_proximity"
                      type="number"
                      min="0"
                      max="10"
                      value={formData.office_proximity}
                      onChange={(e) => handleInputChange('office_proximity', e.target.value)}
                      data-testid="office-proximity-input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="residential_proximity">Residential Proximity (0-10)</Label>
                    <Input
                      id="residential_proximity"
                      type="number"
                      min="0"
                      max="10"
                      value={formData.residential_proximity}
                      onChange={(e) => handleInputChange('residential_proximity', e.target.value)}
                      data-testid="residential-proximity-input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="event_frequency">Event Frequency</Label>
                    <Input
                      id="event_frequency"
                      type="number"
                      value={formData.event_frequency}
                      onChange={(e) => handleInputChange('event_frequency', e.target.value)}
                      data-testid="event-frequency-input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="weekday_footfall">Weekday Footfall</Label>
                    <Input
                      id="weekday_footfall"
                      type="number"
                      value={formData.weekday_footfall}
                      onChange={(e) => handleInputChange('weekday_footfall', e.target.value)}
                      data-testid="weekday-footfall-input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="weekend_footfall">Weekend Footfall</Label>
                    <Input
                      id="weekend_footfall"
                      type="number"
                      value={formData.weekend_footfall}
                      onChange={(e) => handleInputChange('weekend_footfall', e.target.value)}
                      data-testid="weekend-footfall-input"
                    />
                  </div>
                  <div>
                    <Label htmlFor="evening_footfall">Evening Footfall</Label>
                    <Input
                      id="evening_footfall"
                      type="number"
                      value={formData.evening_footfall}
                      onChange={(e) => handleInputChange('evening_footfall', e.target.value)}
                      data-testid="evening-footfall-input"
                    />
                  </div>
                  <div className="col-span-2">
                    <Label htmlFor="rent_affordability">Rent Affordability Ratio</Label>
                    <Input
                      id="rent_affordability"
                      type="number"
                      step="0.01"
                      value={formData.rent_affordability_ratio}
                      onChange={(e) => handleInputChange('rent_affordability_ratio', e.target.value)}
                      data-testid="rent-affordability-input"
                    />
                  </div>
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-emerald-600 hover:bg-emerald-700"
                  disabled={loading}
                  data-testid="submit-prediction-btn"
                >
                  {loading ? (
                    <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Predicting...</>
                  ) : (
                    <><TrendingUp className="w-4 h-4 mr-2" /> Predict Success</>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Results */}
          <div className="space-y-6">
            {prediction && (
              <>
                <Card className="bg-white/80 backdrop-blur-sm shadow-xl" data-testid="prediction-result-card">
                  <CardHeader>
                    <CardTitle style={{fontFamily: 'Space Grotesk, sans-serif'}}>Prediction Results</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div>
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-gray-600">Success Probability</span>
                        <span className={`text-3xl font-bold ${getSuccessColor(prediction.success_probability)}`} data-testid="success-probability">
                          {(prediction.success_probability * 100).toFixed(1)}%
                        </span>
                      </div>
                      <Progress value={prediction.success_probability * 100} className="h-3" />
                    </div>

                    <div className="bg-gradient-to-r from-emerald-50 to-teal-50 p-4 rounded-xl">
                      <p className="text-lg font-semibold text-gray-800 mb-2" data-testid="predicted-class">
                        Status: <span className={getSuccessColor(prediction.success_probability)}>{prediction.predicted_class}</span>
                      </p>
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/80 backdrop-blur-sm shadow-xl" data-testid="ai-insights-card">
                  <CardHeader>
                    <CardTitle style={{fontFamily: 'Space Grotesk, sans-serif'}}>AI Business Insights</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-700 leading-relaxed" style={{fontFamily: 'Inter, sans-serif'}} data-testid="ai-explanation">
                      {prediction.explanation}
                    </p>
                  </CardContent>
                </Card>

                <Button 
                  className="w-full bg-teal-600 hover:bg-teal-700"
                  onClick={() => navigate('/map')}
                  data-testid="view-map-btn"
                >
                  <MapPin className="w-4 h-4 mr-2" />
                  View on Map
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PredictionPage;
