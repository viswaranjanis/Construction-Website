'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'residential',
    message: ''
  });

  const handleChange = (e: any) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Thank you for your inquiry! We will contact you soon.');
    setFormData({ name: '', email: '', projectType: 'residential', message: '' });
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:py-40 bg-gradient-to-br from-blue-50 to-gray-100">
        <div className="max-w-6xl mx-auto px-6 md:px-16 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">Get In Touch</h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Have a project in mind? Our team of experts is ready to discuss your infrastructure needs.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6 md:px-16 grid lg:grid-cols-2 gap-20">
          {/* Contact Info */}
          <div className="space-y-12">
            <div className="space-y-4">
              <span className="text-blue-600 font-semibold text-sm tracking-widest uppercase">CONTACT US</span>
              <h2 className="text-5xl font-bold text-gray-900">Start Your Project</h2>
              <p className="text-lg text-gray-600">
                Our team of elite engineers and architects are ready to bring your vision to life with structural perfection.
              </p>
            </div>

            <div className="space-y-8">
              {[
                {
                  icon: '📍',
                  title: 'Global Headquarters',
                  content: '450 Engineering Way, Suite 800\nChicago, IL 60601, USA'
                },
                {
                  icon: '📞',
                  title: 'Direct Line',
                  content: '+1 (312) 555-0198'
                },
                {
                  icon: '📧',
                  title: 'Email Inquiry',
                  content: 'projects@virandhaicompass.com'
                },
              ].map((contact, idx) => (
                <div key={idx} className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center text-2xl flex-shrink-0">
                    {contact.icon}
                  </div>
                  <div>
                    <h5 className="font-bold text-gray-900 mb-1">{contact.title}</h5>
                    <p className="text-gray-600 whitespace-pre-line">{contact.content}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="pt-8 border-t border-gray-200">
              <p className="text-gray-600 mb-4">Follow us on social media</p>
              <div className="flex gap-4">
                <a href="#" className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all">
                  <span className="text-xl">f</span>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all">
                  <span className="text-xl">𝕏</span>
                </a>
                <a href="#" className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 hover:bg-blue-600 hover:text-white transition-all">
                  <span className="text-xl">in</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-gray-50 rounded-3xl p-12">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-600 uppercase block ml-1">NAME</label>
                  <input 
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border-none rounded-2xl h-14 px-6 focus:ring-2 focus:ring-blue-600 transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-600 uppercase block ml-1">EMAIL</label>
                  <input 
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border-none rounded-2xl h-14 px-6 focus:ring-2 focus:ring-blue-600 transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-600 uppercase block ml-1">PROJECT TYPE</label>
                <select 
                  name="projectType"
                  value={formData.projectType}
                  onChange={handleChange}
                  className="w-full bg-white border-none rounded-2xl h-14 px-6 focus:ring-2 focus:ring-blue-600 transition-all appearance-none cursor-pointer"
                >
                  <option value="residential">Residential Development</option>
                  <option value="commercial">Commercial Infrastructure</option>
                  <option value="industrial">Industrial Facility</option>
                  <option value="bridge">Bridge & Civil Works</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-600 uppercase block ml-1">MESSAGE</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  className="w-full bg-white border-none rounded-2xl p-6 focus:ring-2 focus:ring-blue-600 transition-all resize-none"
                  placeholder="Tell us about your project vision..."
                  rows={4}
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-sm uppercase shadow-lg hover:bg-blue-700 transition-all active:scale-95 duration-200"
              >
                SEND PROJECT INQUIRY
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Map Section (Placeholder) */}
      <section className="py-24 md:py-32 bg-gray-100">
        <div className="max-w-6xl mx-auto px-6 md:px-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">Find Us</h2>
          <div className="w-full h-96 rounded-3xl overflow-hidden bg-gray-300">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2969.8882446389346!2d-87.62979!3d41.88319!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e2ca55810a4cf%3A0x7c41b3d2e5b5b5b5!2s450%20E%20Illinois%20St!5e0!3m2!1sen!2sus!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-6 md:px-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-16 text-center">Frequently Asked Questions</h2>
          
          <div className="space-y-6">
            {[
              {
                q: 'What is your typical project timeline?',
                a: 'Project timelines vary based on complexity and scope. A preliminary consultation typically takes 2 weeks, design phase 4-8 weeks, and construction can range from 6 months to 2+ years.'
              },
              {
                q: 'Do you offer consultation for small projects?',
                a: 'Absolutely! We work with projects of all sizes. We encourage you to contact us with your specific needs and budget, and we\'ll discuss how we can help.'
              },
              {
                q: 'What areas do you currently serve?',
                a: 'We have completed projects in 42 countries across 6 continents. We can discuss your location and any specific requirements during your initial consultation.'
              },
              {
                q: 'What is your approach to sustainability?',
                a: 'Sustainability is core to our values. We incorporate eco-friendly materials, energy-efficient designs, and green building practices in all our projects.'
              },
            ].map((faq, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl border border-gray-200 hover:border-blue-600 transition-all">
                <h3 className="text-lg font-bold text-gray-900 mb-3">{faq.q}</h3>
                <p className="text-gray-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
