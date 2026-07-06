import React, { useState } from 'react';
import { Sparkles, Send, DollarSign, CloudLightning, RefreshCw, Compass, AlertCircle } from 'lucide-react';
import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip, Legend } from 'recharts';

interface ChatMessage {
  sender: 'user' | 'ai';
  text: string;
  plan?: { day: number; title: string; activities: string[] }[];
}

export const AISuite: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'planner' | 'budget' | 'weather'>('planner');

  // AI Chat State
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    {
      sender: 'ai',
      text: "Hello! I am your Malanadu AI Assistant. Tell me how many days you are planning to stay in Chikkamagaluru, your budget, and what you love (trekking, coffee cupping, waterfalls) and I will generate a custom itinerary for you!"
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);

  // Budget Planner State
  const [totalBudgetInput, setTotalBudgetInput] = useState('15000');
  const [budgetData, setBudgetData] = useState<{ name: string; value: number; color: string }[]>([]);

  const handleSendChat = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput;
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setChatInput('');
    setIsTyping(true);

    setTimeout(() => {
      // Custom mocked AI response generation based on queries
      let responseText = "That sounds like an amazing plan! Here is a customized layout I generated for you:";
      let customPlan = [
        { day: 1, title: 'Check In & Coffee Tasting', activities: ['Check-in to estate cottage', 'Cupping masterclass', 'Evening campfire'] },
        { day: 2, title: 'Sunrise Peak & Waterfall Valley', activities: ['Jeep safari to Mullayanagiri peak (Sunrise)', 'Cold dip in Jhari waterfalls', 'Cardamom organic dinner'] },
        { day: 3, title: 'Pepper Trails & Craft Cafe', activities: ['Grafting estate tour walk', 'Sip at Estate Brew Coffee house', 'Departure'] }
      ];

      if (userMsg.toLowerCase().includes('trek') || userMsg.toLowerCase().includes('adventure')) {
        responseText = "For thrill-seekers, I highly recommend this adventure-oriented track:";
        customPlan = [
          { day: 1, title: 'Rig Ride & Wilderness Camp', activities: ['Pick up RE Himalayan 450 bike', 'Ride deep into Baba Budangiri hills', 'Cardamom forest tent pitching'] },
          { day: 2, title: 'Mullayanagiri peak trek', activities: ['Early morning climb to Mullayanagiri peak', 'Guided off-road safari down to Hebbe falls', 'River rafting in Bhadra'] },
          { day: 3, title: 'Cardamom plantation trails', activities: ['ExploreCardamom plantation roads', 'Gorge on traditional Kodagu curries', 'Return ride'] }
        ];
      }

      setChatMessages(prev => [...prev, { sender: 'ai', text: responseText, plan: customPlan }]);
      setIsTyping(false);
    }, 1500);
  };

  const calculateBudgetBreakdown = (e: React.FormEvent) => {
    e.preventDefault();
    const budg = parseFloat(totalBudgetInput);
    if (isNaN(budg) || budg <= 0) return;

    // Simple Apple-like financial logic: Stay (50%), Bike/Permit (15%), Food (20%), Safari (15%)
    setBudgetData([
      { name: 'Estate Stays & Lodging', value: Math.round(budg * 0.5), color: '#0F766E' },
      { name: 'Traditional Dining & Food', value: Math.round(budg * 0.2), color: '#14B8A6' },
      { name: 'Bike Rentals & Travel', value: Math.round(budg * 0.15), color: '#F59E0B' },
      { name: 'Jeep Safari & Permits', value: Math.round(budg * 0.15), color: '#10B981' }
    ]);
  };

  return (
    <div className="w-full page-transition pb-24 max-w-5xl mx-auto px-6 mt-8">
      {/* Visual Header */}
      <div className="flex flex-col gap-2 mb-8 text-center sm:text-left">
        <h2 className="text-3xl md:text-4xl font-display font-extrabold text-gray-905 dark:text-white flex items-center justify-center sm:justify-start gap-2">
          <Sparkles className="w-8 h-8 text-primary animate-pulse" />
          Malanadu AI Travel Suite
        </h2>
        <p className="text-sm text-text-muted-light dark:text-text-muted-dark max-w-xl">
          Leverage our local expert model to structure trips, generate custom budgets, and review weather advisories.
        </p>
      </div>

      {/* Tabs Menu */}
      <div className="flex justify-center p-1 bg-gray-150/45 dark:bg-emerald-950/20 max-w-lg mx-auto sm:mx-0 rounded-2xl border border-gray-100 dark:border-emerald-950/5 mb-10">
        <button
          onClick={() => setActiveTab('planner')}
          className={`flex-1 py-3.5 text-xs font-bold rounded-xl transition-all ${
            activeTab === 'planner'
              ? 'bg-primary text-white shadow-sm'
              : 'text-gray-550 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          🤖 AI Trip Planner
        </button>
        <button
          onClick={() => setActiveTab('budget')}
          className={`flex-1 py-3.5 text-xs font-bold rounded-xl transition-all ${
            activeTab === 'budget'
              ? 'bg-primary text-white shadow-sm'
              : 'text-gray-550 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          💰 AI Budget Planner
        </button>
        <button
          onClick={() => setActiveTab('weather')}
          className={`flex-1 py-3.5 text-xs font-bold rounded-xl transition-all ${
            activeTab === 'weather'
              ? 'bg-primary text-white shadow-sm'
              : 'text-gray-550 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white'
          }`}
        >
          ☁️ AI Weather Advisories
        </button>
      </div>

      {/* Renders Tabs Content */}
      <div className="min-h-[450px]">
        {activeTab === 'planner' && (
          /* AI Trip Planner chat panel */
          <div className="flex flex-col h-[550px] bg-white dark:bg-card-dark rounded-[32px] border border-gray-150/40 dark:border-emerald-950/10 shadow-2xl overflow-hidden">
            {/* Messages box */}
            <div className="flex-1 p-6 overflow-y-auto flex flex-col gap-4">
              {chatMessages.map((msg, idx) => (
                <div 
                  key={idx} 
                  className={`flex flex-col max-w-[85%] ${msg.sender === 'user' ? 'self-end items-end' : 'self-start items-start'}`}
                >
                  <div className={`p-4 rounded-[20px] text-xs font-semibold leading-relaxed shadow-sm ${
                    msg.sender === 'user' 
                      ? 'bg-primary text-white rounded-tr-none' 
                      : 'bg-gray-100 text-gray-800 dark:bg-emerald-950/20 dark:text-gray-250 rounded-tl-none'
                  }`}>
                    {msg.text}
                  </div>

                  {/* Render timeline inside message bubble if present */}
                  {msg.plan && (
                    <div className="w-full mt-4 flex flex-col gap-3 pl-4 border-l-2 border-primary/20">
                      {msg.plan.map((dayPlan, dIdx) => (
                        <div key={dIdx} className="flex flex-col gap-1 text-[11px]">
                          <span className="font-extrabold text-teal-800 dark:text-teal-400">
                            Day {dayPlan.day} • {dayPlan.title}
                          </span>
                          <ul className="list-disc list-inside text-gray-550 dark:text-gray-305 flex flex-col gap-0.5">
                            {dayPlan.activities.map((act, aIdx) => (
                              <li key={aIdx}>{act}</li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="self-start flex items-center gap-1.5 p-3.5 bg-gray-50 dark:bg-emerald-950/5 rounded-[20px] rounded-tl-none">
                  <RefreshCw className="w-4 h-4 text-primary animate-spin" />
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-widest animate-pulse">Local AI typing...</span>
                </div>
              )}
            </div>

            {/* Input bar form */}
            <form onSubmit={handleSendChat} className="p-4 bg-gray-50/50 dark:bg-emerald-950/5 border-t border-gray-150/40 dark:border-emerald-950/10 flex gap-3">
              <input 
                type="text" 
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                placeholder="Ask e.g. 'I want a 3-day family trekking trip'..." 
                className="flex-1 bg-white dark:bg-card-dark border border-gray-150 dark:border-emerald-950/15 rounded-2xl px-4 py-3 text-xs focus:outline-none text-gray-900 dark:text-white"
              />
              <button 
                type="submit" 
                className="bg-primary hover:bg-primary-hover text-white px-5 rounded-2xl shadow flex items-center justify-center"
              >
                <Send className="w-4.5 h-4.5" />
              </button>
            </form>
          </div>
        )}

        {activeTab === 'budget' && (
          /* Budget calculation panel */
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Input card */}
            <div className="bg-white dark:bg-card-dark p-8 rounded-[32px] border border-gray-150/40 dark:border-emerald-950/10 shadow-2xl flex flex-col gap-6">
              <h3 className="text-xl font-bold text-gray-905 dark:text-white flex items-center gap-2">
                <DollarSign className="w-5 h-5 text-primary" />
                Configure Spending Target
              </h3>

              <form onSubmit={calculateBudgetBreakdown} className="flex flex-col gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-primary">Total Planned Budget (INR)</label>
                  <input 
                    type="number" 
                    value={totalBudgetInput}
                    onChange={e => setTotalBudgetInput(e.target.value)}
                    placeholder="Enter budget (e.g. 15000)" 
                    className="w-full bg-gray-50 dark:bg-emerald-950/15 border border-gray-150 dark:border-emerald-950/10 rounded-2xl px-4 py-3.5 text-sm focus:outline-none dark:text-white font-bold"
                  />
                </div>

                <button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary-hover text-white py-3.5 rounded-2xl font-bold active:scale-95 transition-transform shadow flex items-center justify-center gap-2 text-xs"
                >
                  <Compass className="w-4.5 h-4.5" />
                  Generate AI Cost Breakdown
                </button>
              </form>

              <div className="text-[10px] text-text-muted-light dark:text-text-muted-dark leading-relaxed">
                * Our financial allocation models are based on average seasonal homestay costs, typical motorcycle fuel costs, and entry permits in Chikkamagaluru hills.
              </div>
            </div>

            {/* Graph display */}
            <div className="bg-white dark:bg-card-dark p-6 rounded-[32px] border border-gray-150/40 dark:border-emerald-950/10 shadow-2xl flex flex-col justify-center items-center">
              {budgetData.length === 0 ? (
                <div className="text-center text-xs text-gray-400 py-20">
                  Input a budget on the left to review visual chart breakdowns.
                </div>
              ) : (
                <div className="w-full h-80 flex flex-col items-center">
                  <h4 className="text-xs font-bold text-primary uppercase tracking-widest mb-4">Allocation Graph</h4>
                  <ResponsiveContainer width="100%" height="80%">
                    <PieChart>
                      <Pie
                        data={budgetData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                      >
                        {budgetData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip formatter={(value) => `₹${value}`} />
                      <Legend verticalAlign="bottom" height={36} iconSize={8} iconType="circle" wrapperStyle={{ fontSize: 10, fontWeight: 'bold' }} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'weather' && (
          /* Weather advisory widgets */
          <div className="flex flex-col gap-6">
            <h3 className="text-lg font-bold text-gray-905 dark:text-white flex items-center gap-2">
              <CloudLightning className="w-5 h-5 text-primary" />
              Live Mountain Weather Warnings
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Alert 1 */}
              <div className="bg-red-500/5 dark:bg-red-500/10 border border-red-550/10 p-6 rounded-[24px] flex items-start gap-4 shadow-sm">
                <AlertCircle className="w-6 h-6 text-red-500 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1.5 text-xs text-red-950 dark:text-red-400">
                  <span className="font-extrabold uppercase tracking-wider">Heavy Morning Fog Alert (Mullayanagiri)</span>
                  <p className="leading-relaxed">
                    Visibility at high-altitude viewpoints drops below 5 meters between 5:00 AM and 8:30 AM today. Bike travelers are recommended to postpone ridge rides until 9:00 AM.
                  </p>
                  <span className="text-[10px] text-red-550 mt-1 font-bold">Updated 30 mins ago</span>
                </div>
              </div>

              {/* Alert 2 */}
              <div className="bg-amber-500/5 dark:bg-amber-500/10 border border-amber-550/10 p-6 rounded-[24px] flex items-start gap-4 shadow-sm">
                <AlertCircle className="w-6 h-6 text-amber-500 shrink-0 mt-0.5" />
                <div className="flex flex-col gap-1.5 text-xs text-amber-950 dark:text-amber-400">
                  <span className="font-extrabold uppercase tracking-wider">Forest Stream Swell Warning (Hebbe Falls)</span>
                  <p className="leading-relaxed">
                    Cardamom valley headwaters have experienced heavy monsoon rain overflows. Pools near Hebbe waterfall cascades have strong undercurrents. Swimming is temporarily barred.
                  </p>
                  <span className="text-[10px] text-amber-550 mt-1 font-bold">Updated 2 hours ago</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
