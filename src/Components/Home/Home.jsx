import React from 'react'
import { useState } from 'react';
import { Code, Smartphone, Layers, Server, Brain, BookOpen, ArrowRight, Star } from 'lucide-react';
export default function Home() {
  
const [hoveredCard, setHoveredCard] = useState(null);

  const courses = [
    {
      id: 1,
      title: 'Full Stack Development',
      description: 'Master both front-end and back-end technologies to build complete web applications.',
      icon: Layers,
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-200'
    },
    {
      id: 2,
      title: 'Flutter Development',
      description: 'Create beautiful, natively compiled mobile applications for iOS and Android.',
      icon: Smartphone,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200'
    },
    {
      id: 3,
      title: 'Front End Development',
      description: 'Build stunning user interfaces with modern frameworks and responsive design.',
      icon: Code,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-200'
    },
    {
      id: 4,
      title: 'Back End Development',
      description: 'Learn server-side programming, databases, and API development.',
      icon: Server,
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-200'
    },
    {
      id: 5,
      title: 'Python Programming',
      description: 'Master Python for web development, automation, data science, and more.',
      icon: BookOpen,
      color: 'from-yellow-500 to-amber-500',
      bgColor: 'bg-yellow-50',
      borderColor: 'border-yellow-200'
    },
    {
      id: 6,
      title: 'Artificial Intelligence',
      description: 'Explore machine learning, neural networks, and cutting-edge AI technologies.',
      icon: Brain,
      color: 'from-indigo-500 to-purple-500',
      bgColor: 'bg-indigo-50',
      borderColor: 'border-indigo-200'
    },
    {
      id: 7,
      title: 'Programming Fundamentals',
      description: 'Build a solid foundation with core programming concepts and problem-solving.',
      icon: Star,
      color: 'from-teal-500 to-green-500',
      bgColor: 'bg-teal-50',
      borderColor: 'border-teal-200'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white">
        <div className="absolute inset-0 bg-black opacity-10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="text-center">
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 animate-fade-in">
              Transform Your Future
            </h1>
            <p className="text-xl sm:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Master in-demand skills with our comprehensive courses designed for the modern developer
            </p>
            <button className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-opacity-90 transition-all transform hover:scale-105 shadow-xl">
              <a href="https://docs.google.com/forms/d/e/1FAIpQLSf96c-fDAXFrafnQwC-vWsIIGoH3Kfgo5i-XKDNe4TIcPcO5g/viewform?usp=sharing&ouid=103225069410263168806">Start Learning Today</a>
            </button>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-slate-50 to-transparent"></div>
      </div>

      {/* Courses Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            UNX Courses
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Choose from our expertly crafted courses and start your journey to becoming a professional developer
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {courses.map((course) => {
            const Icon = course.icon;
            const isHovered = hoveredCard === course.id;
            
            return (
              <div
                key={course.id}
                className={`relative group cursor-pointer transition-all duration-300 ${
                  isHovered ? 'transform scale-105' : ''
                }`}
                onMouseEnter={() => setHoveredCard(course.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div className={`h-full border-2 ${course.borderColor} ${course.bgColor} rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300`}>
                  <div className={`w-16 h-16 bg-gradient-to-br ${course.color} rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 ${
                    isHovered ? 'rotate-6 scale-110' : ''
                  }`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">
                    {course.title}
                  </h3>
                  
                  <p className="text-gray-600 mb-6 leading-relaxed">
                    {course.description}
                  </p>
                  
                  <div className={`flex items-center text-transparent bg-gradient-to-r ${course.color} bg-clip-text font-semibold transition-all duration-300 ${
                    isHovered ? 'translate-x-2' : ''
                  }`}>
                    Learn More
                    <ArrowRight className={`w-5 h-5 ml-2 transition-transform duration-300 ${
                      isHovered ? 'translate-x-1' : ''
                    }`} style={{ color: 'currentColor' }} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-600 py-16">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Ready to Start Your Learning Journey?
          </h2>
          <p className="text-xl text-purple-100 mb-8">
            Join thousands of students already learning with us
          </p>
          <button className="bg-white text-purple-600 px-8 py-4 rounded-full font-semibold text-lg hover:bg-opacity-90 transition-all transform hover:scale-105 shadow-xl">
          
             <a href="https://docs.google.com/forms/d/e/1FAIpQLSf96c-fDAXFrafnQwC-vWsIIGoH3Kfgo5i-XKDNe4TIcPcO5g/viewform?usp=sharing&ouid=103225069410263168806">Enroll Now</a>
          </button>
        </div>
      </div>
    </div>
  );
}