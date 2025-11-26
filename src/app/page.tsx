import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-500 to-primary-700">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center text-white">
          <h1 className="text-6xl font-bold mb-6">
            ✈️ VoyageCore
          </h1>
          <p className="text-2xl mb-4 text-primary-100">
            AI-Powered Trip Planning Made Simple
          </p>
          <p className="text-lg mb-12 text-primary-200 max-w-2xl mx-auto">
            Let our intelligent AI agents plan your perfect trip. From destination analysis
            to itinerary optimization, we handle everything so you can focus on the adventure.
          </p>

          <div className="flex gap-4 justify-center flex-wrap">
            <Link
              href="/auth/register"
              className="px-8 py-3 bg-white text-primary-600 rounded-lg font-semibold hover:bg-primary-50 transition-colors"
            >
              Get Started
            </Link>
            <Link
              href="/auth/login"
              className="px-8 py-3 bg-primary-600 text-white rounded-lg font-semibold hover:bg-primary-500 transition-colors border-2 border-white"
            >
              Login
            </Link>
          </div>

          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-3">🤖 AI Agents</h3>
              <p className="text-primary-100">
                Our 5-agent pipeline analyzes destinations, prices, and creates optimized itineraries.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-3">💰 Budget Smart</h3>
              <p className="text-primary-100">
                Get the best value with budget-aware planning and cost optimization.
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-6">
              <h3 className="text-xl font-semibold mb-3">🎯 Personalized</h3>
              <p className="text-primary-100">
                Trips tailored to your preferences - food, nature, culture, adventure, and more.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

