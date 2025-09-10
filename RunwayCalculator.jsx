import React, { useState, useEffect } from 'react';
import { Calculator, TrendingDown, TrendingUp, Clock, DollarSign, Target } from 'lucide-react';

const RunwayCalculator = () => {
  const [monthlyBurn, setMonthlyBurn] = useState(50000);
  const [currentRunway, setCurrentRunway] = useState(12);
  const [teamSize, setTeamSize] = useState(8);
  const [results, setResults] = useState(null);

  useEffect(() => {
    calculateResults();
  }, [monthlyBurn, currentRunway, teamSize]);

  const calculateResults = () => {
    // Current inefficiencies
    const hiringHoursLost = teamSize * 30; // 30+ hours per hire
    const monthlyMarketShareLoss = 7.5; // 5-10% average
    const delayedRevenueMonths = 5.5; // 4-7 months average
    
    // Cost calculations
    const foundersHourlyRate = 200; // Estimated founder opportunity cost
    const hiringCostLoss = hiringHoursLost * foundersHourlyRate;
    const monthlyRevenueLoss = monthlyBurn * 0.4; // Assuming 40% potential revenue
    const totalRevenueLoss = monthlyRevenueLoss * delayedRevenueMonths;
    
    // FlatGigs improvements (based on actual client results)
    const burnReduction = monthlyBurn * 0.35; // 35% burn rate reduction
    const growthAcceleration = 6; // 6 months ahead of schedule
    const timeSavings = hiringHoursLost * 0.8; // Maintained for hiring efficiency
    const monthlySavings = burnReduction + (hiringCostLoss * 0.7);
    const totalSavings = monthlySavings * 6; // 6-month impact
    
    // Extended runway from burn reduction
    const newMonthlyBurn = monthlyBurn - burnReduction;
    const extendedRunway = (currentRunway * monthlyBurn) / newMonthlyBurn;

    setResults({
      hiringHoursLost,
      hiringCostLoss,
      totalRevenueLoss,
      delayedRevenueMonths,
      monthlyMarketShareLoss,
      timeSavings,
      growthAcceleration,
      monthlySavings,
      totalSavings,
      extendedRunway,
      burnReduction,
      newMonthlyBurn,
      efficiencyGain: (burnReduction / monthlyBurn) * 100
    });
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gray-900 rounded-lg flex items-center justify-center">
              <Calculator className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900">Runway Efficiency Calculator</h1>
          </div>
          <p className="text-gray-600 text-lg">See how hiring inefficiencies are burning through your runway</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Panel */}
          <div className="bg-white rounded-xl p-8 shadow-lg border">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Startup Details</h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Monthly Burn Rate
                </label>
                <div className="relative">
                  <DollarSign className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="range"
                    min="10000"
                    max="200000"
                    step="5000"
                    value={monthlyBurn}
                    onChange={(e) => setMonthlyBurn(parseInt(e.target.value))}
                    className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-2">
                    <span>$10K</span>
                    <span className="font-bold text-gray-900">{formatCurrency(monthlyBurn)}/month</span>
                    <span>$200K</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Current Runway (Months)
                </label>
                <div className="relative">
                  <Clock className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="range"
                    min="3"
                    max="36"
                    step="1"
                    value={currentRunway}
                    onChange={(e) => setCurrentRunway(parseInt(e.target.value))}
                    className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-2">
                    <span>3 months</span>
                    <span className="font-bold text-gray-900">{currentRunway} months</span>
                    <span>36 months</span>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">
                  Team Size
                </label>
                <div className="relative">
                  <Target className="absolute left-3 top-3 w-5 h-5 text-gray-400" />
                  <input
                    type="range"
                    min="2"
                    max="50"
                    step="1"
                    value={teamSize}
                    onChange={(e) => setTeamSize(parseInt(e.target.value))}
                    className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                  />
                  <div className="flex justify-between text-sm text-gray-500 mt-2">
                    <span>2 people</span>
                    <span className="font-bold text-gray-900">{teamSize} people</span>
                    <span>50 people</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="space-y-6">
            {results && (
              <>
                {/* Current Problems */}
                <div className="bg-white border-2 border-red-500 rounded-xl p-6 shadow-lg">
                  <div className="flex items-center gap-3 mb-4">
                    <TrendingDown className="w-6 h-6 text-red-500" />
                    <h3 className="text-xl font-bold text-red-500">Current Inefficiencies</h3>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-red-500">{results.hiringHoursLost}h</div>
                      <div className="text-sm text-gray-600">Lost to hiring per hire</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-red-500">{results.delayedRevenueMonths} months</div>
                      <div className="text-sm text-gray-600">Longer path to revenue</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-red-500">{formatCurrency(results.hiringCostLoss)}</div>
                      <div className="text-sm text-gray-600">Hiring opportunity cost</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-red-500">{results.monthlyMarketShareLoss}%</div>
                      <div className="text-sm text-gray-600">Market share lost/month</div>
                    </div>
                  </div>

                  <div className="mt-4 p-4 bg-red-50 rounded-lg">
                    <div className="text-sm text-red-600 font-semibold">Total Revenue at Risk</div>
                    <div className="text-3xl font-bold text-red-500">{formatCurrency(results.totalRevenueLoss)}</div>
                  </div>
                </div>

                {/* FlatGigs Solution */}
                <div className="bg-white border-2 border-green-500 rounded-xl p-6 shadow-lg">
                  <div className="flex items-center gap-3 mb-4">
                    <TrendingUp className="w-6 h-6 text-green-600" />
                    <h3 className="text-xl font-bold text-green-600">With FlatGigs</h3>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-green-600">{formatCurrency(results.burnReduction)}</div>
                      <div className="text-sm text-gray-600">Monthly burn reduction</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-green-600">{results.growthAcceleration} months</div>
                      <div className="text-sm text-gray-600">Ahead of schedule</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-green-600">{results.timeSavings}h</div>
                      <div className="text-sm text-gray-600">Time saved per hire</div>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="text-2xl font-bold text-green-600">{results.extendedRunway.toFixed(1)} months</div>
                      <div className="text-sm text-gray-600">Extended runway</div>
                    </div>
                  </div>

                  <div className="mt-4 p-4 bg-green-50 rounded-lg">
                    <div className="text-sm text-green-700 font-semibold">6-Month Value Creation</div>
                    <div className="text-3xl font-bold text-green-600">{formatCurrency(results.totalSavings)}</div>
                  </div>
                </div>

                {/* Key Metrics */}
                <div className="bg-white rounded-xl p-6 border shadow-lg">
                  <h3 className="text-lg font-bold text-gray-900 mb-4">Key Impact Metrics</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Burn Rate Reduction</span>
                      <span className="font-bold text-gray-900">{results.efficiencyGain.toFixed(1)}%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">New Monthly Burn</span>
                      <span className="font-bold text-gray-900">{formatCurrency(results.newMonthlyBurn)}</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-600">Milestone Acceleration</span>
                      <span className="font-bold text-gray-900">6 months faster</span>
                    </div>
                  </div>
                </div>

                {/* CTA */}
                <div className="bg-gray-900 text-white rounded-xl p-6 text-center shadow-lg">
                  <h3 className="text-xl font-bold mb-2">Ready to Cut Burn & Double Growth?</h3>
                  <p className="text-gray-300 mb-4">
                    Join 30+ VC-backed companies optimizing with proven ROI-driven startup professionals
                  </p>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-12">
          <div className="text-gray-500 text-sm">
            leah@flatgigs.com | +971501526556
          </div>
        </div>
      </div>

      <style jsx>{`
        .slider::-webkit-slider-thumb {
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #374151;
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 6px rgba(0,0,0,0.2);
        }

        .slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #374151;
          cursor: pointer;
          border: 2px solid #ffffff;
          box-shadow: 0 2px 6px rgba(0,0,0,0.2);
        }
      `}</style>
    </div>
  );
};

export default RunwayCalculator;