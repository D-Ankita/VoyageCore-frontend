'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { 
  MapPin, 
  Plane, 
  DollarSign, 
  Calendar,
  TrendingUp,
  Globe
} from 'lucide-react';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

export default function MetricsPage() {
  // Mock data
  const stats = {
    totalTrips: 12,
    totalCountries: 8,
    totalCities: 15,
    totalSpent: 25000,
    currency: 'USD',
    upcomingTrips: 2,
  };

  const monthlySpending = [
    { month: 'Jan', amount: 0 },
    { month: 'Feb', amount: 3500 },
    { month: 'Mar', amount: 0 },
    { month: 'Apr', amount: 4200 },
    { month: 'May', amount: 0 },
    { month: 'Jun', amount: 5100 },
    { month: 'Jul', amount: 0 },
    { month: 'Aug', amount: 6800 },
    { month: 'Sep', amount: 0 },
    { month: 'Oct', amount: 2400 },
    { month: 'Nov', amount: 3000 },
    { month: 'Dec', amount: 0 },
  ];

  const categorySpending = [
    { name: 'Accommodation', value: 8500, color: '#0ea5e9' },
    { name: 'Transportation', value: 6000, color: '#8b5cf6' },
    { name: 'Food', value: 5500, color: '#f59e0b' },
    { name: 'Activities', value: 4000, color: '#10b981' },
    { name: 'Other', value: 1000, color: '#6b7280' },
  ];

  const topDestinations = [
    { country: 'France', trips: 3, flag: '🇫🇷' },
    { country: 'Japan', trips: 2, flag: '🇯🇵' },
    { country: 'Italy', trips: 2, flag: '🇮🇹' },
    { country: 'Spain', trips: 2, flag: '🇪🇸' },
    { country: 'USA', trips: 1, flag: '🇺🇸' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Travel Metrics</h1>
          <p className="text-gray-600 mt-2">
            Your travel journey at a glance
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card padding="lg" variant="elevated">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Trips</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalTrips}</p>
              </div>
              <div className="p-3 bg-primary-100 rounded-full">
                <Plane className="h-6 w-6 text-primary-600" />
              </div>
            </div>
            <div className="mt-2 flex items-center text-sm text-green-600">
              <TrendingUp className="h-4 w-4 mr-1" />
              <span>+2 this year</span>
            </div>
          </Card>

          <Card padding="lg" variant="elevated">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Countries</p>
                <p className="text-3xl font-bold text-gray-900">{stats.totalCountries}</p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <Globe className="h-6 w-6 text-green-600" />
              </div>
            </div>
            <div className="mt-2 flex items-center text-sm text-gray-500">
              <MapPin className="h-4 w-4 mr-1" />
              <span>{stats.totalCities} cities</span>
            </div>
          </Card>

          <Card padding="lg" variant="elevated">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Spent</p>
                <p className="text-3xl font-bold text-gray-900">
                  ${stats.totalSpent.toLocaleString()}
                </p>
              </div>
              <div className="p-3 bg-yellow-100 rounded-full">
                <DollarSign className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
            <div className="mt-2 text-sm text-gray-500">
              Avg: ${Math.round(stats.totalSpent / stats.totalTrips).toLocaleString()} per trip
            </div>
          </Card>

          <Card padding="lg" variant="elevated">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Upcoming</p>
                <p className="text-3xl font-bold text-gray-900">{stats.upcomingTrips}</p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <Calendar className="h-6 w-6 text-blue-600" />
              </div>
            </div>
            <div className="mt-2 text-sm text-gray-500">
              Next: Paris in 3 days
            </div>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          {/* Monthly Spending Chart */}
          <Card padding="lg">
            <CardHeader>
              <CardTitle>Monthly Spending</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={monthlySpending}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line
                    type="monotone"
                    dataKey="amount"
                    stroke="#0ea5e9"
                    strokeWidth={2}
                    name="Spending ($)"
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Category Distribution */}
          <Card padding="lg">
            <CardHeader>
              <CardTitle>Spending by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categorySpending}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) =>
                      `${name} ${((percent || 0) * 100).toFixed(0)}%`
                    }
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categorySpending.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 space-y-2">
                {categorySpending.map((category) => (
                  <div key={category.name} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div
                        className="w-3 h-3 rounded-full mr-2"
                        style={{ backgroundColor: category.color }}
                      />
                      <span className="text-sm text-gray-600">{category.name}</span>
                    </div>
                    <span className="text-sm font-medium">${category.value.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Top Destinations */}
        <Card padding="lg">
          <CardHeader>
            <CardTitle>Top Destinations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topDestinations.map((dest, idx) => (
                <div
                  key={dest.country}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    <span className="text-2xl">{dest.flag}</span>
                    <div>
                      <p className="font-semibold text-gray-900">{dest.country}</p>
                      <p className="text-sm text-gray-600">{dest.trips} trips</p>
                    </div>
                  </div>
                  <Badge variant={idx === 0 ? 'primary' : 'default'}>
                    {idx === 0 ? '🏆 Favorite' : `#${idx + 1}`}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

