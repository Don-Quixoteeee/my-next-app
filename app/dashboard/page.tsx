'use client';

import { useState } from 'react';

export default function Dashboard() {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const services = [
    {
      id: 1,
      category: 'emergency',
      title: 'Emergency Resource Support',
      description: 'Offer essential items such as food, clothing, and hygiene kits to individuals in need.',
      icon: '🆘',
      available: 'Immediate',
      details: 'Quick access to basic necessities for those in crisis situations.'
    },
    {
      id: 2,
      category: 'housing',
      title: 'Housing Assistance Referrals',
      description: 'Connect displaced individuals and families to shelters, transitional housing programs, and supportive housing resources.',
      icon: '🏠',
      available: 'Ongoing',
      details: 'Comprehensive housing support and connections to local shelter networks.'
    },
    {
      id: 3,
      category: 'maternal',
      title: 'Support for Pregnant Women',
      description: 'Provide baby essentials like diapers, formula, and maternity items, as well as referrals to prenatal care services.',
      icon: '👶',
      available: 'Immediate',
      details: 'Specialized support for expecting mothers and new families.'
    },
    {
      id: 4,
      category: 'employment',
      title: 'Job Readiness Resources',
      description: 'Offer assistance with resume writing, job applications, and connections to employment resources.',
      icon: '💼',
      available: 'By Appointment',
      details: 'Career development support to help you secure employment.'
    },
    {
      id: 5,
      category: 'resources',
      title: 'Community Resource Guides',
      description: 'Create and distribute guides listing local resources, including food banks, healthcare providers, and childcare services.',
      icon: '📋',
      available: 'Always',
      details: 'Comprehensive directories of local support services.'
    },
    {
      id: 6,
      category: 'virtual',
      title: 'Online Resource Directory',
      description: 'Develop and share a curated list of local and national resources, including housing assistance, food programs, mental health services, and employment opportunities.',
      icon: '🌐',
      available: 'Online 24/7',
      details: 'Digital access to nationwide support resources.'
    },
    {
      id: 7,
      category: 'virtual',
      title: 'Virtual Support Groups',
      description: 'Host online support groups or workshops for pregnant women, families, and individuals facing homelessness to provide encouragement, peer connections, and practical advice.',
      icon: '👥',
      available: 'Scheduled',
      details: 'Connect with others and build your support network online.'
    },
    {
      id: 8,
      category: 'resources',
      title: 'Case Management Assistance',
      description: 'Offer virtual consultations to help individuals navigate systems for housing, healthcare, childcare, and other essential services.',
      icon: '📝',
      available: 'By Appointment',
      details: 'One-on-one guidance through complex support systems.'
    },
    {
      id: 9,
      category: 'virtual',
      title: 'Financial Literacy and Life Skills Webinars',
      description: 'Provide free virtual workshops on budgeting, credit repair, job readiness, and self-sufficiency skills to empower participants.',
      icon: '💰',
      available: 'Weekly',
      details: 'Learn essential skills for financial independence.'
    },
    {
      id: 10,
      category: 'virtual',
      title: 'Email or Chat Helpline',
      description: 'Create a virtual helpline where individuals can ask for guidance, referrals, or emotional support through email or chat services.',
      icon: '💬',
      available: 'Online 24/7',
      details: 'Get help and answers anytime through our digital helpline.'
    },
    {
      id: 11,
      category: 'advocacy',
      title: 'Advocacy and Awareness Campaigns',
      description: 'Launch social media and email campaigns to raise awareness about homelessness and community needs, while also advocating for systemic solutions and mobilizing support.',
      icon: '📢',
      available: 'Ongoing',
      details: 'Join us in advocating for change and raising awareness.'
    }
  ];

  const categories = [
    { id: 'all', name: 'All Services', icon: '📋' },
    { id: 'emergency', name: 'Emergency Support', icon: '🆘' },
    { id: 'housing', name: 'Housing', icon: '🏠' },
    { id: 'maternal', name: 'Maternal Support', icon: '👶' },
    { id: 'employment', name: 'Employment', icon: '💼' },
    { id: 'virtual', name: 'Virtual Services', icon: '🌐' },
    { id: 'resources', name: 'Resources & Guides', icon: '📋' },
    { id: 'advocacy', name: 'Advocacy', icon: '📢' }
  ];

  const filteredServices = selectedCategory === 'all' 
    ? services 
    : services.filter(service => service.category === selectedCategory);

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-blue-600 to-blue-800 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Our Services for 2025
            </h1>
            <p className="text-xl text-blue-100">
              Comprehensive support and resources to help you achieve self-sufficiency and stability.
            </p>
          </div>
        </div>
      </section>

      {/* Quick Contact Banner */}
      <section className="bg-blue-50 border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-center md:text-left">
              <h3 className="text-lg font-semibold text-gray-900 mb-1">Need Immediate Help?</h3>
              <p className="text-gray-600">Contact us now to access emergency resources and support.</p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a 
                href="tel:215-555-0100" 
                className="bg-blue-600 text-white hover:bg-blue-700 px-6 py-3 rounded-lg font-semibold transition-colors text-center whitespace-nowrap"
              >
                📞 Call: (215) 555-0100
              </a>
              <a 
                href="mailto:info@pdrf.org" 
                className="bg-white text-blue-600 border-2 border-blue-600 hover:bg-blue-50 px-6 py-3 rounded-lg font-semibold transition-colors text-center whitespace-nowrap"
              >
                ✉️ Email Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-gray-50 sticky top-16 z-40 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 overflow-x-auto pb-2">
            <span className="text-sm font-medium text-gray-700 whitespace-nowrap">Filter by:</span>
            <div className="flex gap-2">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                  }`}
                >
                  {category.icon} {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-2">
              {selectedCategory === 'all' ? 'All Services' : categories.find(c => c.id === selectedCategory)?.name}
            </h2>
            <p className="text-gray-600">
              {filteredServices.length} service{filteredServices.length !== 1 ? 's' : ''} available
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredServices.map(service => (
              <div 
                key={service.id} 
                className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow border border-gray-200 overflow-hidden"
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="text-4xl">{service.icon}</div>
                    <span className="px-3 py-1 bg-green-100 text-green-800 text-xs font-semibold rounded-full">
                      {service.available}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {service.description}
                  </p>
                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-sm text-gray-500 italic">
                      {service.details}
                    </p>
                  </div>
                </div>
                <div className="bg-gray-50 px-6 py-4">
                  <a 
                    href="/contact" 
                    className="text-blue-600 hover:text-blue-700 font-semibold text-sm flex items-center"
                  >
                    Learn More & Access →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How to Access Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
            How to Access Our Services
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                1
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Contact Us</h3>
              <p className="text-gray-600">
                Reach out via phone, email, or our online chat helpline to connect with our team.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                2
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Discuss Your Needs</h3>
              <p className="text-gray-600">
                Share your situation with us so we can understand how best to support you.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-600 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4 text-white text-2xl font-bold">
                3
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Get Connected</h3>
              <p className="text-gray-600">
                We'll connect you with the right resources, services, and support for your journey.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Don't wait to get the help you need. Our team is ready to support you today.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact" 
              className="bg-white text-blue-600 hover:bg-gray-100 px-8 py-4 rounded-lg text-lg font-semibold transition-colors"
            >
              Contact Us Now
            </a>
            <a 
              href="/about" 
              className="bg-blue-700 text-white hover:bg-blue-600 px-8 py-4 rounded-lg text-lg font-semibold transition-colors border-2 border-white"
            >
              Learn About Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
