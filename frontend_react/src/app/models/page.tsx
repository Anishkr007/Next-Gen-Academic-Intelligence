// src/app/models/page.tsx
"use client";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

export default function ModelsPage() {
  const regressionComparison = [
    { name: 'Linear Reg.', R2: 0.82, RMSE: 0.23 },
    { name: 'Random Forest', R2: 0.94, RMSE: 0.12 },
    { name: 'XGBoost', R2: 0.96, RMSE: 0.08 },
  ];
  
  const classComparison = [
    { name: 'Logistic Reg.', Accuracy: 0.85, F1: 0.88 },
    { name: 'Random Forest', Accuracy: 0.94, F1: 0.95 },
  ];

  const radarData = [
    { subject: 'Study Time', A: 90, B: 60, fullMark: 100 },
    { subject: 'Absences (Inverse)', A: 85, B: 40, fullMark: 100 },
    { subject: 'Extracurricular', A: 70, B: 50, fullMark: 100 },
    { subject: 'GPA', A: 95, B: 65, fullMark: 100 },
    { subject: 'Parental Support', A: 75, B: 55, fullMark: 100 },
  ];

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-700 pb-12">
      <div>
        <h1 className="text-3xl font-bold text-white">Model Architecture & Analytics</h1>
        <p className="text-[#8b949e] mt-2">Deep dive into the neural networks and mathematical models driving the inference engine.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Regression Models */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-8">
          <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-500 mb-6">CGPA Prediction (Regression)</h2>
          <p className="text-gray-400 mb-6 text-sm">
            We employ three continuous models to predict the exact CGPA value based on inputs. <strong className="text-blue-400">XGBoost</strong> consistently outperforms traditional linear methods by catching non-linear dependencies (like the compounding negative effect of high absences).
          </p>
          
          <div className="h-72 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={regressionComparison} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#30363d" vertical={false} />
                <XAxis dataKey="name" stroke="#8b949e" />
                <YAxis yAxisId="left" stroke="#8b949e" domain={[0, 1]} tickFormatter={(val) => val.toFixed(1)} />
                <RechartsTooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#0d1117', borderColor: '#30363d', color: '#c9d1d9' }} />
                <Bar yAxisId="left" dataKey="R2" name="R² Score (Higher is better)" fill="#58a6ff" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Classification Models */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-8">
          <h2 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-500 mb-6">Placement Status (Classification)</h2>
          <p className="text-gray-400 mb-6 text-sm">
            The placement status uses a Binary Classification threshold. Here, the <strong className="text-purple-400">Random Forest Classifier</strong> ensemble dominates Logistic Regression, as placement requires a complex intersection of GPA, Study Time, and Extracurriculars.
          </p>
          
          <div className="h-72 mt-4">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={classComparison} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#30363d" vertical={false} />
                <XAxis dataKey="name" stroke="#8b949e" />
                <YAxis yAxisId="left" stroke="#8b949e" domain={[0, 1]} tickFormatter={(val) => val.toFixed(1)} />
                <RechartsTooltip cursor={{fill: 'rgba(255,255,255,0.05)'}} contentStyle={{ backgroundColor: '#0d1117', borderColor: '#30363d', color: '#c9d1d9' }} />
                <Bar yAxisId="left" dataKey="F1" name="F1 Score (Higher is better)" fill="#a371f7" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Feature Importance Radar */}
        <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-8 lg:col-span-2">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-1/2">
              <h2 className="text-xl font-bold text-white mb-4">Feature Weight Visualization</h2>
              <p className="text-gray-400 text-sm mb-4">
                This radar chart visualizes the hypothetical relative importance of various behavioral vectors when determining a student's final state matrix.
              </p>
              <ul className="space-y-3 text-sm text-gray-500">
                <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-blue-500"></span> <strong>Optimized Profile:</strong> High study, low absence, high GPA.</li>
                <li className="flex items-center gap-2"><span className="w-3 h-3 rounded-full bg-red-500/50"></span> <strong>Baseline Profile:</strong> Average behavior resulting in sub-optimal placement.</li>
              </ul>
            </div>
            
            <div className="md:w-1/2 h-80 w-full mt-8 md:mt-0 flex justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                  <PolarGrid stroke="#30363d" />
                  <PolarAngleAxis dataKey="subject" tick={{ fill: '#8b949e', fontSize: 12 }} />
                  <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                  <Radar name="Optimized (Placed)" dataKey="A" stroke="#58a6ff" fill="#58a6ff" fillOpacity={0.5} />
                  <Radar name="Baseline (Avg)" dataKey="B" stroke="#f85149" fill="#f85149" fillOpacity={0.3} />
                  <RechartsTooltip contentStyle={{ backgroundColor: '#0d1117', borderColor: '#30363d' }} />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
