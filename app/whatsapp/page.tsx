'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Input } from '@/components/ui/Input';
import { MessageCircle, CheckCircle, XCircle, Phone, Bell, Send } from 'lucide-react';

export default function WhatsAppPage() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [showQR, setShowQR] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleConnect = async () => {
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setShowQR(true);
      setLoading(false);
    }, 1000);
  };

  const handleVerify = async () => {
    setLoading(true);
    // Simulate verification
    setTimeout(() => {
      setIsConnected(true);
      setShowQR(false);
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">WhatsApp Assistant</h1>
          <p className="text-gray-600 mt-2">
            Stay connected with your travel plans on the go
          </p>
        </div>

        {/* Connection Status */}
        <Card variant="elevated" padding="lg" className="mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className={`p-3 rounded-full ${isConnected ? 'bg-green-100' : 'bg-gray-100'}`}>
                <MessageCircle className={`h-8 w-8 ${isConnected ? 'text-green-600' : 'text-gray-400'}`} />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">
                  {isConnected ? 'Connected' : 'Not Connected'}
                </h3>
                <p className="text-sm text-gray-600">
                  {isConnected
                    ? 'Your WhatsApp assistant is active'
                    : 'Connect your WhatsApp to receive updates'}
                </p>
              </div>
            </div>
            <Badge variant={isConnected ? 'success' : 'default'}>
              {isConnected ? (
                <>
                  <CheckCircle className="h-4 w-4 mr-1" />
                  Active
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 mr-1" />
                  Inactive
                </>
              )}
            </Badge>
          </div>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Connection Setup */}
          <Card padding="lg">
            <CardHeader>
              <CardTitle>Connect WhatsApp</CardTitle>
              <CardDescription>
                Link your WhatsApp number to receive trip updates and interact with your assistant
              </CardDescription>
            </CardHeader>
            <CardContent>
              {!isConnected && !showQR && (
                <div className="space-y-4">
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+1 (555) 123-4567"
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    />
                  </div>
                  <Button
                    variant="primary"
                    fullWidth
                    onClick={handleConnect}
                    loading={loading}
                  >
                    Generate QR Code
                  </Button>
                  <p className="text-xs text-gray-500 text-center">
                    We'll send a QR code to verify your number
                  </p>
                </div>
              )}

              {showQR && !isConnected && (
                <div className="space-y-4">
                  <div className="bg-gray-100 rounded-lg p-8 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-48 h-48 bg-white rounded-lg border-4 border-primary-600 mb-4 flex items-center justify-center">
                        <MessageCircle className="h-16 w-16 text-primary-600" />
                      </div>
                      <p className="text-sm text-gray-600">
                        Scan this QR code with WhatsApp
                      </p>
                    </div>
                  </div>
                  <Button
                    variant="primary"
                    fullWidth
                    onClick={handleVerify}
                    loading={loading}
                  >
                    I've Scanned the Code
                  </Button>
                  <Button variant="ghost" fullWidth onClick={() => setShowQR(false)}>
                    Cancel
                  </Button>
                </div>
              )}

              {isConnected && (
                <div className="space-y-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                    <div className="flex items-center">
                      <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
                      <div>
                        <p className="text-sm font-medium text-green-900">
                          Successfully Connected
                        </p>
                        <p className="text-sm text-green-700">
                          Phone: {phoneNumber || '+1 (555) 123-4567'}
                        </p>
                      </div>
                    </div>
                  </div>
                  <Button variant="danger" fullWidth onClick={() => setIsConnected(false)}>
                    Disconnect
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Features & Settings */}
          <Card padding="lg">
            <CardHeader>
              <CardTitle>Notification Settings</CardTitle>
              <CardDescription>
                Choose what updates you want to receive
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    title: 'Trip Reminders',
                    description: 'Get notified before your trip starts',
                    enabled: true,
                  },
                  {
                    title: 'Daily Itinerary',
                    description: 'Receive your daily schedule every morning',
                    enabled: true,
                  },
                  {
                    title: 'Weather Alerts',
                    description: 'Get warnings about weather changes',
                    enabled: false,
                  },
                  {
                    title: 'Budget Updates',
                    description: 'Track spending as you travel',
                    enabled: true,
                  },
                  {
                    title: 'Flight Updates',
                    description: 'Real-time flight status notifications',
                    enabled: false,
                  },
                ].map((setting, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                  >
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{setting.title}</p>
                      <p className="text-xs text-gray-600">{setting.description}</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        defaultChecked={setting.enabled}
                        className="sr-only peer"
                        disabled={!isConnected}
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-primary-300 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-600 peer-disabled:opacity-50"></div>
                    </label>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recent Messages */}
        {isConnected && (
          <Card padding="lg" className="mt-6">
            <CardHeader>
              <CardTitle>Recent Messages</CardTitle>
              <CardDescription>Your conversation with the travel assistant</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    type: 'received',
                    message: 'Your trip to Paris starts in 3 days! Ready to explore?',
                    time: '2 hours ago',
                  },
                  {
                    type: 'sent',
                    message: 'Yes! Can you show me tomorrow\'s itinerary?',
                    time: '2 hours ago',
                  },
                  {
                    type: 'received',
                    message:
                      'Here\'s your Day 1 plan: Morning visit to Eiffel Tower, lunch at Le Jules Verne, afternoon at Louvre Museum...',
                    time: '2 hours ago',
                  },
                ].map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.type === 'sent' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-lg p-3 ${
                        msg.type === 'sent'
                          ? 'bg-primary-600 text-white'
                          : 'bg-gray-100 text-gray-900'
                      }`}
                    >
                      <p className="text-sm">{msg.message}</p>
                      <p
                        className={`text-xs mt-1 ${
                          msg.type === 'sent' ? 'text-primary-100' : 'text-gray-500'
                        }`}
                      >
                        {msg.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex gap-2">
                <input
                  type="text"
                  placeholder="Type a message..."
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                />
                <Button variant="primary">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Features Overview */}
        <Card padding="lg" className="mt-6">
          <CardHeader>
            <CardTitle>What You Can Do</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {[
                {
                  icon: <Bell className="h-6 w-6" />,
                  title: 'Get Updates',
                  description: 'Receive real-time notifications about your trips',
                },
                {
                  icon: <MessageCircle className="h-6 w-6" />,
                  title: 'Ask Questions',
                  description: 'Chat with AI to modify plans or get recommendations',
                },
                {
                  icon: <CheckCircle className="h-6 w-6" />,
                  title: 'Quick Actions',
                  description: 'Check-in, update budget, mark activities complete',
                },
              ].map((feature, idx) => (
                <div key={idx} className="text-center p-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary-100 text-primary-600 mb-3">
                    {feature.icon}
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-1">{feature.title}</h4>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

