import React from 'react'
import { useAuth } from '../contexts/AuthContext'
import { Link } from 'react-router-dom';

const Home = () => {
  const { user, isAuthenticated, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50">
        {/* Animated Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-64 h-64 bg-gradient-to-r from-emerald-200/40 to-teal-300/40 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-cyan-200/30 to-blue-300/30 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute top-1/2 left-1/3 w-72 h-72 bg-gradient-to-r from-teal-200/25 to-emerald-300/25 rounded-full blur-3xl animate-pulse delay-500"></div>
        </div>
        
        {/* Enhanced Loading Animation */}
        <div className="text-center relative z-10">
          <div className="relative mb-6">
            <div className="w-20 h-20 border-4 border-emerald-200 rounded-full animate-spin"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 border-4 border-emerald-500 rounded-full animate-spin reverse"></div>
          </div>
          <p className="text-lg font-medium text-emerald-700 animate-pulse">Loading delicious recipes...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-4rem)] relative overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50">
      
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating Gradient Orbs */}
        <div className="absolute -top-20 -left-20 w-80 h-80 bg-gradient-to-r from-emerald-300/50 to-teal-400/50 rounded-full blur-3xl animate-float"></div>
        <div className="absolute top-1/3 -right-32 w-96 h-96 bg-gradient-to-r from-cyan-300/40 to-blue-400/40 rounded-full blur-3xl animate-float-delayed"></div>
        <div className="absolute -bottom-32 left-1/4 w-72 h-72 bg-gradient-to-r from-teal-300/45 to-emerald-400/45 rounded-full blur-3xl animate-float-slow"></div>
        
        {/* Animated Shapes */}
        <div className="absolute top-20 right-20 w-20 h-20 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-lg transform rotate-45 animate-spin-slow opacity-20"></div>
        <div className="absolute bottom-32 left-16 w-16 h-32 bg-gradient-to-b from-cyan-400 to-blue-500 transform -skew-y-12 animate-sway opacity-25 rounded-lg"></div>
        <div className="absolute top-1/2 left-1/3 w-12 h-12 bg-gradient-to-r from-teal-500 to-emerald-600 rounded-full animate-bounce-slow opacity-30"></div>
        <div className="absolute top-3/4 right-1/4 w-8 h-16 bg-gradient-to-b from-purple-400 to-pink-500 transform rotate-45 animate-pulse opacity-20 rounded-lg"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.03]">
          <div className="grid grid-cols-20 gap-12 p-8 transform rotate-12">
            {[...Array(120)].map((_, i) => (
              <div 
                key={i} 
                className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse" 
                style={{
                  animationDelay: `${i * 30}ms`,
                  animationDuration: `${2000 + (i % 5) * 500}ms`
                }}
              ></div>
            ))}
          </div>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-16">
        <div className="text-center">
          
          {/* Enhanced Hero Section */}
          <div className="backdrop-blur-xl bg-white/60 rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl border border-white/40 mb-16 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
              <div className="absolute top-0 left-0 w-32 h-32 bg-emerald-500 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
              <div className="absolute bottom-0 right-0 w-48 h-48 bg-cyan-500 rounded-full translate-x-1/2 translate-y-1/2"></div>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold bg-gradient-to-r from-emerald-600 via-teal-600 to-cyan-600 bg-clip-text text-transparent mb-6 sm:mb-8 relative">
              {isAuthenticated ? `Welcome back, ${user.name || user.email}!` : 'Welcome to DineFit!'}
              <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full"></div>
            </h1>
            
            <p className="text-xl sm:text-2xl lg:text-3xl text-slate-600 mb-8 sm:mb-12 max-w-4xl mx-auto leading-relaxed font-light">
              {isAuthenticated 
                ? 'Ready to plan your next delicious meal?' 
                : 'Transform your cooking experience with AI-powered meal planning'
              }
            </p>
            
            {/* Enhanced CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-8">
              {isAuthenticated ? (
                <Link 
                  to="/dashboard" 
                  className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl hover:from-emerald-600 hover:to-teal-700 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-1000"></div>
                  <span className="relative flex items-center gap-2">
                    Go to Dashboard 
                    <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                </Link>
              ) : (
                <>
                  <Link 
                    to="/signup" 
                    className="group relative inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl hover:from-emerald-600 hover:to-teal-700 transform hover:scale-105 transition-all duration-300 shadow-xl hover:shadow-2xl overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-1000"></div>
                    <span className="relative flex items-center gap-3">
                      Start Your Journey
                      <svg className="w-6 h-6 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                      </svg>
                    </span>
                  </Link>
                  <Link 
                    to="/login" 
                    className="group inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-slate-700 bg-white/80 backdrop-blur-sm rounded-2xl hover:bg-white transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl border border-slate-200/60 hover:border-slate-300"
                  >
                    <span className="relative">Sign In</span>
                  </Link>
                </>
              )}
            </div>
            
            {/* Stats Bar */}
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-8 border-t border-slate-200/40">
              {['500+ Recipes', 'AI Powered', 'Custom Plans'].map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-cyan-600 bg-clip-text text-transparent">
                    {stat}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Enhanced Feature Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 mt-16 sm:mt-20">
            {[
              {
                icon: "👨‍🍳",
                title: "Personal Recipes",
                description: "Discover recipes tailored to your personal taste preferences and cooking style.",
                gradient: "from-emerald-500 to-teal-600",
                bgGradient: "from-emerald-100/40 to-teal-100/40"
              },
              {
                icon: "🔍",
                title: "Smart Discovery",
                description: "Find new recipes that match your flavor preferences and dietary requirements.",
                gradient: "from-teal-500 to-cyan-600",
                bgGradient: "from-teal-100/40 to-cyan-100/40"
              },
              {
                icon: "❤️",
                title: "Recipe Favorites",
                description: "Save and organize recipes you love, creating your personalized collection.",
                gradient: "from-cyan-500 to-blue-600",
                bgGradient: "from-cyan-100/40 to-blue-100/40"
              },
              {
                icon: "🗓️",
                title: "Meal Planner",
                description: "Plan your meals effortlessly with personalized diet options and flexible scheduling.",
                gradient: "from-purple-500 to-pink-600",
                bgGradient: "from-purple-100/40 to-pink-100/40",
                link: true
              }
            ].map((feature, index) => (
              <div 
                key={index}
                className="group relative backdrop-blur-lg bg-white/50 p-8 sm:p-10 rounded-3xl shadow-xl hover:shadow-2xl transition-all duration-500 border border-white/40 transform hover:-translate-y-3 overflow-hidden"
              >
                {/* Animated Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.bgGradient} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}></div>
                
                {/* Hover Effect Border */}
                <div className={`absolute inset-0 rounded-3xl bg-gradient-to-r ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10`}>
                  <div className="absolute inset-[2px] rounded-3xl bg-white/50 backdrop-blur-lg"></div>
                </div>

                <div className="relative z-10">
                  <div className="text-6xl sm:text-7xl mb-6 filter drop-shadow-lg transform group-hover:scale-110 transition-transform duration-300">
                    {feature.icon}
                  </div>
                  <h3 className={`text-2xl sm:text-3xl font-bold bg-gradient-to-r ${feature.gradient} bg-clip-text text-transparent mb-4`}>
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 text-base sm:text-lg leading-relaxed font-light">
                    {feature.description}
                  </p>
                </div>

                {/* Shine Effect */}
                <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 translate-x-full group-hover:translate-x-0 transition-transform duration-1000"></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
