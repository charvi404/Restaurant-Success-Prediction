import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import axios from 'axios';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { ArrowLeft, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import 'leaflet/dist/leaflet.css';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const MapInsightsPage = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState([]);
  const [insights, setInsights] = useState('');
  const [loading, setLoading] = useState(true);
  const [insightsLoading, setInsightsLoading] = useState(false);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get(`${API}/stats`);
      setStats(response.data.stats || []);
      await fetchInsights(response.data.stats || []);
    } catch (error) {
      console.error('Error fetching stats:', error);
      toast.error('Failed to load map data');
    } finally {
      setLoading(false);
    }
  };

  const fetchInsights = async (statsData) => {
    setInsightsLoading(true);
    try {
      const areaData = statsData.map(s => `${s.area}: ${(s.success_rate * 100).toFixed(1)}%`).join(', ');
      const response = await axios.post(`${API}/map-insights`, {
        area_data: areaData
      });
      setInsights(response.data.insights || 'Unable to generate insights');
    } catch (error) {
      console.error('Error fetching insights:', error);
      setInsights('Unable to generate AI insights at this time.');
    } finally {
      setInsightsLoading(false);
    }
  };

  const getMarkerColor = (rate) => {
    if (rate >= 0.7) return '#10b981'; // emerald
    if (rate >= 0.5) return '#f59e0b'; // amber
    return '#ef4444'; // red
  };

  const getMarkerRadius = (rate) => {
    return 8 + (rate * 12);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-emerald-600" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-teal-50 to-cyan-50 py-8">
      <div className="container mx-auto px-6 max-w-7xl">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/predict')}
            data-testid="back-to-predict-btn"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-4xl font-bold text-gray-900" style={{fontFamily: 'Space Grotesk, sans-serif'}} data-testid="map-page-title">
            Area Success Map
          </h1>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Map */}
          <div className="lg:col-span-2">
            <Card className="bg-white/80 backdrop-blur-sm shadow-xl overflow-hidden" data-testid="map-container">
              <CardHeader>
                <CardTitle style={{fontFamily: 'Space Grotesk, sans-serif'}}>Restaurant Success by Area</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="h-[600px]" data-testid="leaflet-map">
                  <MapContainer
                    center={[18.5204, 73.8567]}
                    zoom={12}
                    style={{ height: '100%', width: '100%' }}
                  >
                    <TileLayer
                      url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                      attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    />
                    {stats.map((stat, idx) => (
                      <CircleMarker
                        key={idx}
                        center={stat.coordinates}
                        radius={getMarkerRadius(stat.success_rate)}
                        pathOptions={{
                          color: getMarkerColor(stat.success_rate),
                          fillColor: getMarkerColor(stat.success_rate),
                          fillOpacity: 0.6,
                          weight: 2
                        }}
                        data-testid={`marker-${stat.area.toLowerCase().replace(' ', '-')}`}
                      >
                        <Popup>
                          <div className="text-center">
                            <p className="font-semibold text-gray-900">{stat.area}</p>
                            <p className="text-sm text-gray-600">Success Rate: {(stat.success_rate * 100).toFixed(1)}%</p>
                          </div>
                        </Popup>
                      </CircleMarker>
                    ))}
                  </MapContainer>
                </div>
              </CardContent>
            </Card>

            {/* Legend */}
            <Card className="bg-white/80 backdrop-blur-sm shadow-xl mt-4" data-testid="map-legend">
              <CardContent className="py-4">
                <div className="flex items-center justify-center gap-8">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-emerald-500"></div>
                    <span className="text-sm text-gray-600">High (≥70%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-amber-500"></div>
                    <span className="text-sm text-gray-600">Medium (50-70%)</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded-full bg-red-500"></div>
                    <span className="text-sm text-gray-600">Low (&lt;50%)</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Insights Panel */}
          <div className="space-y-6">
            <Card className="bg-white/80 backdrop-blur-sm shadow-xl" data-testid="ai-insights-panel">
              <CardHeader>
                <CardTitle style={{fontFamily: 'Space Grotesk, sans-serif'}}>AI Market Insights</CardTitle>
              </CardHeader>
              <CardContent>
                {insightsLoading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin text-emerald-600" />
                  </div>
                ) : (
                  <p className="text-gray-700 leading-relaxed" style={{fontFamily: 'Inter, sans-serif'}} data-testid="map-insights-text">
                    {insights}
                  </p>
                )}
              </CardContent>
            </Card>

            <Card className="bg-white/80 backdrop-blur-sm shadow-xl" data-testid="area-stats-panel">
              <CardHeader>
                <CardTitle style={{fontFamily: 'Space Grotesk, sans-serif'}}>Area Statistics</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {stats
                    .sort((a, b) => b.success_rate - a.success_rate)
                    .map((stat, idx) => (
                      <div key={idx} className="flex justify-between items-center py-2 border-b border-gray-200 last:border-0" data-testid={`area-stat-${idx}`}>
                        <span className="text-sm font-medium text-gray-700">{stat.area}</span>
                        <span className="text-sm font-semibold" style={{color: getMarkerColor(stat.success_rate)}}>
                          {(stat.success_rate * 100).toFixed(1)}%
                        </span>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MapInsightsPage;
