"use client"
import React, { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis
} from "recharts";
import { TrendingUp, Award, Activity, Target, User, LogOut, Menu, X } from "lucide-react";

export default function StudentDashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const mockData = {
    results: {
      latest: {
        demographics: { name: "Alex Johnson" },
        fitness_points: {
          "Grip Strength": 4.2,
          "Speed": 3.8,
          "Agility": 4.5,
          "Lower Body Power": 4.0,
          "Stamina": 3.5,
          "Upper Body Power": 3.9,
          "Reaction Time": 4.3,
          "Reflex": 4.1,
          "Balance": 3.7,
          "Hand-Eye Coordination": 4.4
        },
        fitness_bands: {
          "Grip Strength": "Good",
          "Speed": "Average",
          "Agility": "Excellent",
          "Lower Body Power": "Good",
          "Stamina": "Average",
          "Upper Body Power": "Good",
          "Reaction Time": "Excellent",
          "Reflex": "Good",
          "Balance": "Average",
          "Hand-Eye Coordination": "Excellent"
        },
        fitness_raw_scores: {
          "Grip Strength": 42.5,
          "Speed": 7.2,
          "Agility": 9.8,
          "Lower Body Power": 2.1,
          "Stamina": 12,
          "Upper Body Power": 8.5,
          "Reaction Time": 15.3,
          "Reflex": 8,
          "Balance": 45.2,
          "Hand-Eye Coordination": 9
        },
        overall_theory_band: "Growth Mindset",
        recommendations: [
          {
            Sport: "Basketball",
            OverallSuitabilityScore: 8.7,
            KeyStrengths: ["Agility", "Hand-Eye Coordination", "Reaction Time"],
            PersonalAlignment: ["Your quick reflexes and coordination make you perfect for fast-paced team sports"]
          },
          {
            Sport: "Tennis",
            OverallSuitabilityScore: 8.3,
            KeyStrengths: ["Reaction Time", "Agility", "Upper Body Power"],
            PersonalAlignment: ["Individual sport that rewards precision and quick thinking"]
          },
          {
            Sport: "Soccer",
            OverallSuitabilityScore: 7.9,
            KeyStrengths: ["Stamina", "Lower Body Power", "Agility"],
            PersonalAlignment: ["Team-based sport with continuous movement"]
          }
        ]
      },
      history: {
        "Jan": { timestamp: "2024-01-15", fitness_points: { "Speed": 3.5, "Agility": 4.0 } },
        "Feb": { timestamp: "2024-02-20", fitness_points: { "Speed": 3.7, "Agility": 4.2 } },
        "Mar": { timestamp: "2024-03-15", fitness_points: { "Speed": 3.8, "Agility": 4.5 } },
        "Apr": { timestamp: "2024-04-10", fitness_points: { "Speed": 3.9, "Agility": 4.3 } },
        "May": { timestamp: "2024-05-12", fitness_points: { "Speed": 4.0, "Agility": 4.6 } },
        "Jun": { timestamp: "2024-06-18", fitness_points: { "Speed": 4.1, "Agility": 4.7 } }
      }
    },
    schoolId: "Lincoln High School",
    studentId: "ST2024-1547"
  };

  const [data] = useState(mockData);
  const { results, schoolId, studentId } = data;
  const latest = results?.latest || {};
  const history = results?.history || {};
  const fitnessPoints = latest.fitness_points || {};
  const bands = latest.fitness_bands || {};
  const rawScores = latest.fitness_raw_scores || {};

  const overallScore = Object.values(fitnessPoints).reduce((acc, v) => acc + v, 0);
  const avgScore = (overallScore / Object.keys(fitnessPoints).length).toFixed(1);
  const excellentCount = Object.values(bands).filter(b => b === "Excellent").length;
  const totalTests = Object.keys(fitnessPoints).length;

  const radarData = Object.entries(fitnessPoints).map(([metric, score]) => ({
    metric: metric.length > 15 ? metric.substring(0, 12) + '...' : metric,
    score: score,
    fullMax: 5
  }));

  const monthlyData = Object.entries(history).map(([month, payload]) => ({
    month,
    score: Object.values(payload.fitness_points || {}).reduce((acc, v) => acc + (v || 0), 0) / Object.keys(payload.fitness_points || {}).length * 20
  }));

  const COLORS = {
    "Excellent": "#10b981",
    "Good": "#3b82f6",
    "Average": "#f59e0b",
    "Developing": "#ef4444",
    "Needs Improvement": "#6b7280"
  };

  const recommendations = latest.recommendations || [];

  const testUnits = {
    "Grip Strength": "kg",
    "Speed": "sec",
    "Agility": "sec",
    "Lower Body Power": "m",
    "Stamina": "laps",
    "Upper Body Power": "m",
    "Reaction Time": "cm",
    "Reflex": "/10",
    "Balance": "sec",
    "Hand-Eye Coordination": "/10",
  };

  // Sidebar component
  const Sidebar = () => (
    <>
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0, 0, 0, 0.5)',
            zIndex: 40,
            display: window.innerWidth < 1024 ? 'block' : 'none'
          }}
        />
      )}
      
      <div style={{
        width: '260px',
        background: '#0f172a',
        minHeight: '100vh',
        padding: '2rem 1.5rem',
        position: 'fixed',
        left: 0,
        top: 0,
        zIndex: 50,
        transform: window.innerWidth < 1024 ? (sidebarOpen ? 'translateX(0)' : 'translateX(-100%)') : 'translateX(0)',
        transition: 'transform 0.3s ease'
      }}>
        {/* Close button for mobile */}
        <button
          onClick={() => setSidebarOpen(false)}
          style={{
            position: 'absolute',
            top: '1.5rem',
            right: '1rem',
            background: 'transparent',
            border: 'none',
            color: '#94a3b8',
            cursor: 'pointer',
            display: window.innerWidth < 1024 ? 'block' : 'none',
            padding: '0.5rem'
          }}
        >
          <X size={24} />
        </button>

        <div style={{ marginBottom: '3rem' }}>
          <div style={{ 
            fontSize: '1.5rem', 
            fontWeight: '700', 
            color: '#10b981',
            display: 'flex',
            alignItems: 'center',
            gap: '0.5rem'
          }}>
            <Activity size={32} />
            <span>AltasAI</span>
          </div>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{
            padding: '0.875rem 1rem',
            borderRadius: '12px',
            background: '#10b981',
            color: 'white',
            fontWeight: '600',
            fontSize: '0.95rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
          }}>
            <Activity size={20} />
            Dashboard
          </div>
          <div style={{
            padding: '0.875rem 1rem',
            borderRadius: '12px',
            color: '#94a3b8',
            fontWeight: '500',
            fontSize: '0.95rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            transition: 'all 0.2s'
          }}>
            <Award size={20} />
            Analytics
          </div>
          <div style={{
            padding: '0.875rem 1rem',
            borderRadius: '12px',
            color: '#94a3b8',
            fontWeight: '500',
            fontSize: '0.95rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
          }}>
            <Target size={20} />
            Reports
          </div>
          <div style={{
            padding: '0.875rem 1rem',
            borderRadius: '12px',
            color: '#94a3b8',
            fontWeight: '500',
            fontSize: '0.95rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem'
          }}>
            <User size={20} />
            Profile
          </div>
        </nav>

        <div style={{
          position: 'absolute',
          bottom: '2rem',
          left: '1.5rem',
          right: '1.5rem'
        }}>
          <div style={{
            background: 'rgba(16, 185, 129, 0.1)',
            borderRadius: '12px',
            padding: '1rem',
            border: '1px solid rgba(16, 185, 129, 0.2)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
              <div style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#10b981',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontWeight: '700',
                fontSize: '1.1rem',
                flexShrink: 0
              }}>
                {latest.demographics?.name?.charAt(0) || 'A'}
              </div>
              <div style={{ overflow: 'hidden' }}>
                <div style={{ color: 'white', fontWeight: '600', fontSize: '0.95rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {latest.demographics?.name || 'Alex Johnson'}
                </div>
                <div style={{ color: '#64748b', fontSize: '0.8rem' }}>{studentId}</div>
              </div>
            </div>
            <button style={{
              width: '100%',
              padding: '0.625rem',
              background: 'transparent',
              border: '1px solid #334155',
              borderRadius: '8px',
              color: '#94a3b8',
              fontSize: '0.875rem',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.5rem',
              fontWeight: '500'
            }}>
              <LogOut size={16} />
              Logout
            </button>
          </div>
        </div>
      </div>
    </>
  );

  return (
    <div style={{ display: 'flex', background: '#f8fafc', minHeight: '100vh' }}>
      <Sidebar />
      
      <div style={{ 
        marginLeft: window.innerWidth >= 1024 ? '260px' : '0',
        flex: 1, 
        padding: window.innerWidth >= 768 ? '2rem 3rem' : '1rem',
        width: '100%',
        maxWidth: '100%',
        boxSizing: 'border-box'
      }}>
        {/* Mobile Menu Button */}
        <button
          onClick={() => setSidebarOpen(true)}
          style={{
            display: window.innerWidth < 1024 ? 'flex' : 'none',
            alignItems: 'center',
            justifyContent: 'center',
            width: '40px',
            height: '40px',
            background: '#10b981',
            border: 'none',
            borderRadius: '8px',
            color: 'white',
            cursor: 'pointer',
            marginBottom: '1rem',
            boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
          }}
        >
          <Menu size={24} />
        </button>

        {/* Header */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: window.innerWidth >= 768 ? 'center' : 'flex-start',
            marginBottom: '0.5rem',
            flexDirection: window.innerWidth >= 768 ? 'row' : 'column',
            gap: '1rem'
          }}>
            <h1 style={{ 
              margin: 0, 
              fontSize: window.innerWidth >= 768 ? '2rem' : '1.5rem',
              fontWeight: '700', 
              color: '#0f172a',
              lineHeight: 1.2
            }}>
              Welcome Back, <span style={{ color: '#10b981' }}>{latest.demographics?.name?.split(' ')[0] || 'Alex'}</span>
            </h1>
            <div style={{
              padding: '0.625rem 1.25rem',
              background: 'white',
              borderRadius: '12px',
              border: '1px solid #e2e8f0',
              fontSize: '0.875rem',
              color: '#64748b',
              fontWeight: '500',
              whiteSpace: 'nowrap'
            }}>
              {new Date().toLocaleDateString('en-US', { 
                weekday: window.innerWidth >= 768 ? 'short' : undefined,
                month: 'short', 
                day: 'numeric', 
                year: 'numeric' 
              })}
            </div>
          </div>
          <p style={{ margin: 0, color: '#64748b', fontSize: '0.95rem' }}>
            Here's your athletic performance summary
          </p>
        </div>

        {/* Stats Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: window.innerWidth >= 1024 ? 'repeat(4, 1fr)' : window.innerWidth >= 640 ? 'repeat(2, 1fr)' : '1fr',
          gap: '1.5rem', 
          marginBottom: '2rem' 
        }}>
          {/* Card 1 - Overall Score */}
          <div style={{
            background: 'linear-gradient(135deg, #059669 0%, #10b981 100%)',
            borderRadius: '20px',
            padding: '1.5rem',
            color: 'white',
            boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: 'rgba(255,255,255,0.2)',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Award size={24} />
              </div>
              <div style={{
                background: 'rgba(255,255,255,0.25)',
                padding: '0.375rem 0.75rem',
                borderRadius: '8px',
                fontSize: '0.75rem',
                fontWeight: '600',
                display: 'flex',
                alignItems: 'center',
                gap: '0.25rem'
              }}>
                <TrendingUp size={14} />
                +17.8%
              </div>
            </div>
            <div style={{ fontSize: '0.875rem', opacity: 0.9, marginBottom: '0.5rem' }}>
              Overall Score
            </div>
            <div style={{ fontSize: window.innerWidth >= 768 ? '2.25rem' : '1.875rem', fontWeight: '700', letterSpacing: '-0.02em' }}>
              {avgScore}
              <span style={{ fontSize: '1rem', opacity: 0.8, fontWeight: '500' }}> /5.0</span>
            </div>
          </div>

          {/* Card 2 - Tests Completed */}
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '1.5rem',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: '#dbeafe',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Activity size={24} color="#3b82f6" />
              </div>
              <div style={{
                background: '#d1fae5',
                color: '#065f46',
                padding: '0.375rem 0.75rem',
                borderRadius: '8px',
                fontSize: '0.75rem',
                fontWeight: '600'
              }}>
                Complete
              </div>
            </div>
            <div style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>
              Total Tests
            </div>
            <div style={{ fontSize: window.innerWidth >= 768 ? '2.25rem' : '1.875rem', fontWeight: '700', color: '#0f172a', letterSpacing: '-0.02em' }}>
              {totalTests}
            </div>
          </div>

          {/* Card 3 - Excellence Rate */}
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '1.5rem',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: '#fef3c7',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Target size={24} color="#f59e0b" />
              </div>
            </div>
            <div style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>
              Excellence Rate
            </div>
            <div style={{ fontSize: window.innerWidth >= 768 ? '2.25rem' : '1.875rem', fontWeight: '700', color: '#0f172a', letterSpacing: '-0.02em' }}>
              {((excellentCount / totalTests) * 100).toFixed(0)}%
            </div>
          </div>

          {/* Card 4 - Mindset */}
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: '1.5rem',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem' }}>
              <div style={{
                width: '48px',
                height: '48px',
                background: '#e0e7ff',
                borderRadius: '12px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <User size={24} color="#6366f1" />
              </div>
            </div>
            <div style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '0.5rem' }}>
              Mindset
            </div>
            <div style={{ fontSize: window.innerWidth >= 768 ? '1.25rem' : '1.125rem', fontWeight: '700', color: '#0f172a' }}>
              {latest.overall_theory_band || "Growth"}
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: window.innerWidth >= 1024 ? '2fr 1fr' : '1fr',
          gap: '1.5rem', 
          marginBottom: '1.5rem' 
        }}>
          {/* Monthly Progress Chart */}
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: window.innerWidth >= 768 ? '1.75rem' : '1.25rem',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: window.innerWidth >= 640 ? 'center' : 'flex-start',
              marginBottom: '1.5rem',
              flexDirection: window.innerWidth >= 640 ? 'row' : 'column',
              gap: '1rem'
            }}>
              <div>
                <h3 style={{ margin: 0, fontSize: '1.125rem', fontWeight: '700', color: '#0f172a', marginBottom: '0.25rem' }}>
                  Performance Trend
                </h3>
                <p style={{ margin: 0, fontSize: '0.875rem', color: '#64748b' }}>Monthly average scores</p>
              </div>
              <select style={{
                padding: '0.5rem 0.75rem',
                borderRadius: '8px',
                border: '1px solid #e2e8f0',
                background: 'white',
                fontSize: '0.875rem',
                color: '#64748b',
                cursor: 'pointer',
                fontWeight: '500'
              }}>
                <option>This Year</option>
              </select>
            </div>
            <ResponsiveContainer width="100%" height={window.innerWidth >= 640 ? 240 : 200}>
              <BarChart data={monthlyData} margin={{ top: 5, right: 5, left: -20, bottom: 5 }}>
                <defs>
                  <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#10b981" stopOpacity={0.8}/>
                    <stop offset="100%" stopColor="#10b981" stopOpacity={0.4}/>
                  </linearGradient>
                </defs>
                <XAxis 
                  dataKey="month" 
                  axisLine={false}
                  tickLine={false}
                  style={{ fontSize: '0.75rem', fill: '#94a3b8' }}
                />
                <YAxis 
                  axisLine={false}
                  tickLine={false}
                  style={{ fontSize: '0.75rem', fill: '#94a3b8' }}
                  domain={[0, 100]}
                />
                <Tooltip 
                  contentStyle={{ 
                    background: 'white', 
                    border: '1px solid #e2e8f0', 
                    borderRadius: '12px',
                    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                    padding: '0.75rem'
                  }}
                  cursor={{ fill: 'rgba(16, 185, 129, 0.05)' }}
                />
                <Bar 
                  dataKey="score" 
                  fill="url(#barGradient)" 
                  radius={[8, 8, 0, 0]}
                  barSize={window.innerWidth >= 640 ? 40 : 30}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Physical Profile Radar */}
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: window.innerWidth >= 768 ? '1.75rem' : '1.25rem',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ marginBottom: '1rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.125rem', fontWeight: '700', color: '#0f172a', marginBottom: '0.25rem' }}>
                Physical Profile
              </h3>
              <p style={{ margin: 0, fontSize: '0.875rem', color: '#64748b' }}>Overall assessment</p>
            </div>
            <ResponsiveContainer width="100%" height={window.innerWidth >= 640 ? 240 : 200}>
              <RadarChart data={radarData.slice(0, 6)}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis 
                  dataKey="metric" 
                  style={{ fontSize: window.innerWidth >= 640 ? '0.7rem' : '0.6rem', fill: '#64748b' }}
                />
                <PolarRadiusAxis 
                  angle={90} 
                  domain={[0, 5]} 
                  style={{ fontSize: '0.7rem', fill: '#64748b' }}
                />
                <Radar 
                  name="Score" 
                  dataKey="score" 
                  stroke="#10b981" 
                  fill="#10b981" 
                  fillOpacity={0.5}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recommendations Section */}
        {recommendations.length > 0 && (
          <div style={{
            background: 'white',
            borderRadius: '20px',
            padding: window.innerWidth >= 768 ? '1.75rem' : '1.25rem',
            marginBottom: '1.5rem',
            boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
            border: '1px solid #e2e8f0'
          }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <h3 style={{ margin: 0, fontSize: '1.125rem', fontWeight: '700', color: '#0f172a', marginBottom: '0.25rem' }}>
                🏆 Sport Recommendations
              </h3>
              <p style={{ margin: 0, fontSize: '0.875rem', color: '#64748b' }}>
                Top matches based on your profile
              </p>
            </div>
            <div style={{ 
              display: 'grid', 
              gridTemplateColumns: window.innerWidth >= 1024 ? 'repeat(3, 1fr)' : window.innerWidth >= 640 ? 'repeat(2, 1fr)' : '1fr',
              gap: '1.25rem' 
            }}>
              {recommendations.slice(0, 3).map((rec, idx) => (
                <div key={rec.Sport} style={{
                  background: idx === 0 ? 'linear-gradient(135deg, #dcfce7 0%, #d1fae5 100%)' : '#f8fafc',
                  borderRadius: '16px',
                  padding: '1.5rem',
                  border: idx === 0 ? '2px solid #10b981' : '1px solid #e2e8f0',
                  position: 'relative',
                  cursor: 'pointer',
                  transition: 'transform 0.2s, box-shadow 0.2s'
                }}>
                  {idx === 0 && (
                    <div style={{
                      position: 'absolute',
                      top: '-10px',
                      right: '1rem',
                      background: '#fbbf24',
                      color: 'white',
                      padding: '0.25rem 0.75rem',
                      borderRadius: '8px',
                      fontSize: '0.75rem',
                      fontWeight: '700',
                      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                    }}>
                      Best Match
                    </div>
                  )}
                  <div style={{
                    fontSize: '2rem',
                    marginBottom: '0.75rem'
                  }}>
                    {idx === 0 ? '🏀' : idx === 1 ? '🎾' : '⚽'}
                  </div>
                  <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '1.25rem', fontWeight: '700', color: '#0f172a' }}>
                    {rec.Sport}
                  </h4>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '1rem'
                  }}>
                    <div style={{
                      background: idx === 0 ? '#10b981' : '#64748b',
                      color: 'white',
                      padding: '0.25rem 0.625rem',
                      borderRadius: '6px',
                      fontSize: '0.75rem',
                      fontWeight: '700'
                    }}>
                      {rec.OverallSuitabilityScore?.toFixed(1)}
                    </div>
                    <span style={{ fontSize: '0.75rem', color: '#64748b' }}>Suitability</span>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.875rem', color: '#475569', lineHeight: '1.5' }}>
                    {rec.PersonalAlignment?.[0]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Recent Activity Table */}
        <div style={{
          background: 'white',
          borderRadius: '20px',
          padding: window.innerWidth >= 768 ? '1.75rem' : '1.25rem',
          boxShadow: '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
          border: '1px solid #e2e8f0'
        }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <h3 style={{ margin: 0, fontSize: '1.125rem', fontWeight: '700', color: '#0f172a', marginBottom: '0.25rem' }}>
              Recent Test Results
            </h3>
            <p style={{ margin: 0, fontSize: '0.875rem', color: '#64748b' }}>
              Your latest performance metrics
            </p>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: window.innerWidth >= 640 ? 'auto' : '600px' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #f1f5f9' }}>
                  <th style={{ padding: window.innerWidth >= 640 ? '0.875rem 1rem' : '0.75rem 0.5rem', textAlign: 'left', fontSize: '0.8rem', fontWeight: '600', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Test Name
                  </th>
                  <th style={{ padding: window.innerWidth >= 640 ? '0.875rem 1rem' : '0.75rem 0.5rem', textAlign: 'left', fontSize: '0.8rem', fontWeight: '600', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Score
                  </th>
                  <th style={{ padding: window.innerWidth >= 640 ? '0.875rem 1rem' : '0.75rem 0.5rem', textAlign: 'left', fontSize: '0.8rem', fontWeight: '600', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Performance
                  </th>
                  <th style={{ padding: window.innerWidth >= 640 ? '0.875rem 1rem' : '0.75rem 0.5rem', textAlign: 'right', fontSize: '0.8rem', fontWeight: '600', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                    Points
                  </th>
                </tr>
              </thead>
              <tbody>
                {Object.entries(fitnessPoints).slice(0, 6).map(([test, points], idx) => {
                  const band = bands[test];
                  const rawScore = rawScores[test];
                  const color = COLORS[band] || "#64748b";
                  const unit = testUnits[test] || "";
                  
                  return (
                    <tr key={test} style={{ 
                      borderBottom: idx < 5 ? '1px solid #f1f5f9' : 'none',
                      transition: 'background 0.2s'
                    }}>
                      <td style={{ padding: window.innerWidth >= 640 ? '1rem' : '0.75rem 0.5rem', fontSize: window.innerWidth >= 640 ? '0.9rem' : '0.85rem', fontWeight: '600', color: '#0f172a' }}>
                        {test}
                      </td>
                      <td style={{ padding: window.innerWidth >= 640 ? '1rem' : '0.75rem 0.5rem', fontSize: window.innerWidth >= 640 ? '0.875rem' : '0.8rem', color: '#64748b' }}>
                        {rawScore !== undefined && rawScore !== null ? `${rawScore.toFixed(1)} ${unit}` : "N/A"}
                      </td>
                      <td style={{ padding: window.innerWidth >= 640 ? '1rem' : '0.75rem 0.5rem' }}>
                        <span style={{
                          display: 'inline-block',
                          padding: '0.375rem 0.75rem',
                          background: color,
                          color: 'white',
                          borderRadius: '8px',
                          fontSize: window.innerWidth >= 640 ? '0.75rem' : '0.7rem',
                          fontWeight: '600',
                          whiteSpace: 'nowrap'
                        }}>
                          {band}
                        </span>
                      </td>
                      <td style={{ padding: window.innerWidth >= 640 ? '1rem' : '0.75rem 0.5rem', textAlign: 'right', fontSize: window.innerWidth >= 640 ? '1.125rem' : '1rem', fontWeight: '700', color: color }}>
                        {points.toFixed(1)}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}