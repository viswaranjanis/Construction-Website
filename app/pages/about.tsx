'use client';

import Link from 'next/link';

export default function About() {
  return (
    <>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:py-40 bg-gradient-to-br from-blue-50 to-gray-100">
        <div className="max-w-6xl mx-auto px-6 md:px-16 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900">About VIRANDHAI COMPASS</h1>
            <p className="text-lg text-gray-600">
              Since 2006, we've been redefining what's possible in infrastructure and construction.
            </p>
          </div>
          <div className="relative hidden md:block">
            <div className="w-full aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl bg-gray-300">
              <img 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCSulxAQiMdzx7ce09ggbPhBP26bVCSb2HWPC1uZkvDhDmrIE3ZSsdKI_kGIljzQWcn1nr8RFPYxt2RRQd69A5degHN-5WjyMHRIYMpAHQDiIN_cpGCy34alKkhqxduGnrurm9ZgZmKEs1F9zowE1ML9Lop7rT5MGoxGnWA7aFGeFyYBVjlPSip89Li-UM8U6AO0G29IyRStnR4v1ZNiox_zLOHeumvsn1FIOTbK8YKyBlcSpa6AVezchgOxsJ3N_vU9oxj3uYskFoy"
                alt="About us"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6 md:px-16">
          <div className="grid md:grid-cols-2 gap-16">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">Our Mission</h2>
              <p className="text-lg text-gray-600">
                To deliver transformative infrastructure solutions that enhance communities, advance sustainability, and set new standards of excellence in every project we undertake.
              </p>
              <p className="text-gray-600">
                We believe that great engineering combines technical precision with aesthetic vision. Every structure we build is a testament to our commitment to quality.
              </p>
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">Our Vision</h2>
              <p className="text-lg text-gray-600">
                To be the globally recognized leader in innovative, sustainable infrastructure that shapes the future of human habitation and connectivity.
              </p>
              <p className="text-gray-600">
                We envision a world where engineering excellence and environmental stewardship go hand in hand, creating structures that benefit generations to come.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 md:py-32 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6 md:px-16">
          <h2 className="text-5xl font-bold text-center text-gray-900 mb-20">Our Core Values</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { title: 'Excellence', desc: 'Uncompromising commitment to quality in every detail.' },
              { title: 'Innovation', desc: 'Embracing cutting-edge technology and methodologies.' },
              { title: 'Sustainability', desc: 'Building for today while protecting tomorrow.' },
              { title: 'Integrity', desc: 'Transparent, honest partnerships with all stakeholders.' },
            ].map((value, idx) => (
              <div key={idx} className="bg-white p-8 rounded-2xl text-center">
                <h3 className="text-2xl font-bold text-blue-600 mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-6 md:px-16">
          <h2 className="text-5xl font-bold text-center text-gray-900 mb-20">Leadership Team</h2>
          
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { name: 'James Mitchell', role: 'Chief Executive Officer', bio: '25+ years in global infrastructure development' },
              { name: 'Dr. Sarah Chen', role: 'Chief Technology Officer', bio: 'PhD in Structural Engineering, MIT' },
              { name: 'Marcus Bellew', role: 'Chief Financial Officer', bio: 'Former investment banker with 20 years experience' },
            ].map((member, idx) => (
              <div key={idx} className="text-center">
                <div className="w-32 h-32 rounded-full bg-gray-300 mx-auto mb-6 overflow-hidden">
                  <img 
                    src={`https://ui-avatars.com/api/?name=${member.name.replace(' ', '+')}&background=0D8ABC&color=fff`}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-semibold mb-3">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32 bg-blue-600 text-white">
        <div className="max-w-6xl mx-auto px-6 md:px-16 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Partner With Us?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Let's discuss how VIRANDHAI COMPASS can bring your next project to life with precision and excellence.
          </p>
          <Link href="/contact" className="inline-block bg-white text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-gray-100 transition-all">
            GET IN TOUCH
          </Link>
        </div>
      </section>
    </>
  );
}
