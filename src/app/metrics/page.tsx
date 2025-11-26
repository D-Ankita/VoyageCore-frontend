'use client';

import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { useMetrics } from '@/hooks/useMetrics';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#00f2fe'];

export default function MetricsPage() {
  const { data: metrics, isLoading, error } = useMetrics();

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="text-center py-12">Loading metrics...</div>
      </DashboardLayout>
    );
  }

  if (error || !metrics) {
    return (
      <DashboardLayout>
        <div className="text-center py-12 text-red-600">
          Failed to load metrics. Please try again later.
        </div>
      </DashboardLayout>
    );
  }

  // Prepare data for charts
  const httpRequests = metrics.counters['http_requests_total'] || 0;
  const httpErrors = metrics.counters['http_requests_errors_total'] || 0;
  const cacheHits = metrics.counters['cache_hits_total'] || 0;
  const cacheMisses = metrics.counters['cache_misses_total'] || 0;
  const totalCache = cacheHits + cacheMisses;
  const cacheHitRate = totalCache > 0 ? (cacheHits / totalCache) * 100 : 0;

  const jobsProcessed = metrics.counters['jobs_processed_total'] || 0;
  const jobsFailed = metrics.counters['jobs_failed_total'] || 0;

  const agentExecutions = metrics.counters['agent_executions_total'] || 0;
  const agentErrors = metrics.counters['agent_errors_total'] || 0;

  // Chart data
  const cacheData = [
    { name: 'Hits', value: cacheHits },
    { name: 'Misses', value: cacheMisses },
  ];

  const jobData = [
    { name: 'Processed', value: jobsProcessed },
    { name: 'Failed', value: jobsFailed },
  ];

  const requestData = [
    { name: 'Success', value: httpRequests - httpErrors },
    { name: 'Errors', value: httpErrors },
  ];

  // Get histogram stats for request duration
  const requestDuration = metrics.histograms['http_request_duration_ms'] || {
    count: 0,
    avg: 0,
    min: 0,
    max: 0,
  };

  return (
    <DashboardLayout>
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-8">System Metrics</h1>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm text-gray-600 mb-1">HTTP Requests</div>
            <div className="text-3xl font-bold text-gray-900">{httpRequests.toLocaleString()}</div>
            <div className="text-sm text-red-600 mt-1">{httpErrors} errors</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm text-gray-600 mb-1">Cache Hit Rate</div>
            <div className="text-3xl font-bold text-gray-900">{cacheHitRate.toFixed(1)}%</div>
            <div className="text-sm text-gray-500 mt-1">
              {cacheHits} hits / {cacheMisses} misses
            </div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm text-gray-600 mb-1">Jobs Processed</div>
            <div className="text-3xl font-bold text-gray-900">{jobsProcessed.toLocaleString()}</div>
            <div className="text-sm text-red-600 mt-1">{jobsFailed} failed</div>
          </div>
          <div className="bg-white rounded-lg shadow p-6">
            <div className="text-sm text-gray-600 mb-1">Avg Request Time</div>
            <div className="text-3xl font-bold text-gray-900">
              {requestDuration.avg.toFixed(0)}ms
            </div>
            <div className="text-sm text-gray-500 mt-1">
              Min: {requestDuration.min}ms / Max: {requestDuration.max}ms
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-4">Cache Performance</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={cacheData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {cacheData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-4">Job Status</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={jobData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {jobData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold mb-4">Request Status</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={requestData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {requestData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Agent Metrics */}
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold mb-4">Agent Execution Metrics</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-gray-600">Total Executions</div>
              <div className="text-2xl font-bold">{agentExecutions.toLocaleString()}</div>
            </div>
            <div>
              <div className="text-sm text-gray-600">Errors</div>
              <div className="text-2xl font-bold text-red-600">{agentErrors.toLocaleString()}</div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

