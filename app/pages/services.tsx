'use client';

import Link from 'next/link';

export default function Services() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:py-40 bg-gradient-to-br from-blue-50 to-gray-100">
        <div className="max-w-6xl mx-auto px-6 md:px-16 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">Our Services</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive end-to-end infrastructure solutions tailored to your unique project requirements.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-2 gap-12">
            {[
              {
                id: 'residential',
                icon: '🏘️',
                title: 'Residential Development',
                desc: 'Ultra-luxury living spaces and residential complexes designed with sustainable materials, smart-home integration, and premium finishes.',
                features: ['Luxury Condominiums', 'Eco-friendly Design', 'Smart Home Technology', 'Sustainable Materials']
              },
              {
                id: 'commercial',
                icon: '🏢',
                title: 'Commercial Infrastructure',
                desc: 'High-performance corporate offices, retail hubs, and mixed-use developments optimized for modern business flows.',
                features: ['Corporate Offices', 'Retail Centers', 'Mixed-Use Projects', 'Flexible Workspaces']
              },
              {
                id: 'industrial',
                icon: '🏭',
                title: 'Industrial Facilities',
                desc: 'Heavy-duty manufacturing facilities and logistics centers built for maximum efficiency and operational excellence.',
                features: ['Manufacturing Plants', 'Logistics Centers', 'Warehousing', 'Supply Chain Optimization']
              },
              {
                id: 'infrastructure',
                icon: '🌉',
                title: 'Infrastructure & Civil Works',
                desc: 'Public works, bridges, tunnels, and transport systems that connect societies and fuel economic growth.',
                features: ['Bridges & Spans', 'Transit Systems', 'Tunnels & Underpasses', 'Road Networks']
              },
            ].map((service) => (
              <div key={service.id} id={service.id} className="bg-gradient-to-br from-white to-gray-50 p-12 rounded-2xl border border-blue-100 hover:shadow-xl transition-shadow">
                <div className="text-5xl mb-6">{service.icon}</div>
                <h2 className="text-3xl font-bold text-gray-900 mb-4">{service.title}</h2>
                <p className="text-gray-600 mb-8">{service.desc}</p>
                <div className="space-y-3 mb-8">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3">
                      <span className="text-blue-600 font-bold">✓</span>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
                <Link href="/contact" className="text-blue-600 font-semibold hover:text-blue-700 flex items-center gap-2">
                  LEARN MORE →
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 md:px-16">
          <h2 className="text-5xl font-bold text-center text-gray-900 mb-20">Our Service Process</h2>
          
          <div className="space-y-12">
            {[
              {
                num: '01',
                title: 'Consultation & Assessment',
                desc: 'We begin with an in-depth understanding of your project goals, constraints, and vision for success.'
              },
              {
                num: '02',
                title: 'Design & Planning',
                desc: 'Our team creates detailed architectural and engineering plans with advanced 3D modeling and feasibility studies.'
              },
              {
                num: '03',
                title: 'Regulatory & Compliance',
                desc: 'We navigate all necessary permits, regulations, and approvals to ensure smooth project progression.'
              },
              {
                num: '04',
                title: 'Construction Management',
                desc: 'Our expert teams execute the project with precision, quality control, and on-time delivery.'
              },
              {
                num: '05',
                title: 'Handover & Support',
                desc: 'Final inspections, quality assurance, and ongoing support to ensure your satisfaction.'
              },
            ].map((step, idx) => (
              <div key={idx} className="flex gap-8 items-start">
                <div className="w-20 h-20 rounded-2xl bg-blue-600 text-white flex items-center justify-center text-2xl font-bold flex-shrink-0">
                  {step.num}
                </div>
                <div className="flex-1 pt-2">
                  <h3 className="text-2xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600 text-lg">{step.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-blue-600 text-white">
        <div className="max-w-6xl mx-auto px-6 md:px-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Start Your Project?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Contact us today to discuss which service solution is perfect for your infrastructure needs.
          </p>
          <Link href="/contact" className="inline-block bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all">
            REQUEST CONSULTATION
          </Link>
        </div>
      </section>
    </>
  );
}
