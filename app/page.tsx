'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/Button';
import { 
  Plane, 
  Map, 
  Wallet, 
  MessageCircle, 
  Calendar,
  BarChart3,
  CheckCircle,
  ArrowRight
} from 'lucide-react';
import { useEffect } from 'react';

export default function LandingPage() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      router.push('/dashboard');
    }
  }, [isAuthenticated, router]);

  const features = [
    {
      icon: <Calendar className="h-8 w-8" />,
      title: 'Smart Trip Planning',
      description: 'AI-powered itinerary generation tailored to your preferences and budget',
    },
    {
      icon: <Map className="h-8 w-8" />,
      title: 'Interactive Itineraries',
      description: 'Day-by-day plans with maps, weather forecasts, and navigation links',
    },
    {
      icon: <Wallet className="h-8 w-8" />,
      title: 'Budget Tracking',
      description: 'Track expenses with automatic currency conversion and spending insights',
    },
    {
      icon: <MessageCircle className="h-8 w-8" />,
      title: 'WhatsApp Assistant',
      description: 'Get travel updates and make changes on the go via WhatsApp',
    },
    {
      icon: <BarChart3 className="h-8 w-8" />,
      title: 'Travel Analytics',
      description: 'Visualize your travel history, spending patterns, and favorite destinations',
    },
    {
      icon: <CheckCircle className="h-8 w-8" />,
      title: 'Smart Checklists',
      description: 'Never forget anything with automated packing and preparation lists',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
          <div className="text-center">
            {/* Logo */}
            <div className="flex items-center justify-center mb-8">
              <Plane className="h-16 w-16 text-primary-600" />
            </div>

            {/* Heading */}
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
              Your Travel Dashboard,
              <br />
              <span className="text-primary-600">Planner & Companion</span>
            </h1>

            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-10">
              VoyageCore transforms the way you plan and experience travel. From AI-powered 
              itineraries to real-time WhatsApp assistance, everything you need is in one place.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/register">
                <Button size="lg" variant="primary" className="min-w-[200px]">
                  Plan Your Trip
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline" className="min-w-[200px]">
                  Sign In
                </Button>
              </Link>
            </div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-20 left-10 transform rotate-12">
            <Plane className="h-32 w-32 text-primary-600" />
          </div>
          <div className="absolute bottom-20 right-10 transform -rotate-12">
            <Map className="h-32 w-32 text-primary-600" />
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Travel Smart
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Powerful features designed to make travel planning effortless and enjoyable
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="text-primary-600 mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* How It Works Section */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How It Works
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Get started in minutes and experience stress-free travel planning
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '1',
                title: 'Create Account',
                description: 'Sign up in seconds and set your travel preferences',
              },
              {
                step: '2',
                title: 'Plan Your Trip',
                description: 'Enter destination, dates, and budget - let AI do the rest',
              },
              {
                step: '3',
                title: 'Review & Customize',
                description: 'Fine-tune your itinerary with smart suggestions',
              },
              {
                step: '4',
                title: 'Travel & Enjoy',
                description: 'Access everything offline, get updates via WhatsApp',
              },
            ].map((step) => (
              <div key={step.step} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary-600 text-white text-2xl font-bold mb-4">
                  {step.step}
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="bg-primary-600 rounded-2xl p-12 text-center text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
            Join travelers who are planning smarter and experiencing more with VoyageCore
          </p>
          <Link href="/register">
            <Button size="lg" variant="secondary" className="min-w-[250px]">
              Get Started Free
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center space-x-2 text-gray-600">
            <Plane className="h-5 w-5" />
            <span className="font-semibold">VoyageCore</span>
            <span>© 2025</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

