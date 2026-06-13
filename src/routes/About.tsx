import React from 'react'
import { Navigation, Hero, SectionHeader, CTASection, Footer } from '../components'

export const About: React.FC = () => {
  return (
    <>
      <Navigation />

      {/* Hero */}
      <Hero
        title="About Lions Club Marasandra"
        subtitle="Our vision, mission, and commitment to community service"
        backgroundImage="/images/hero/about-hero.jpg"
      />

      {/* Mission & Vision */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {/* Mission */}
            <div>
              <h2 className="text-3xl font-bold text-neutral-900 mb-4">Our Mission</h2>
              <p className="text-neutral-600 text-lg leading-relaxed mb-6">
                To empower individuals and strengthen communities through community service projects and charitable initiatives. We believe in the power of collective action to create meaningful social change and improve the quality of life for those in need.
              </p>
              <p className="text-neutral-600 text-lg leading-relaxed">
                Our mission is guided by the principles of Service, Charity, Fellowship, and International Peace & Understanding.
              </p>
            </div>

            {/* Vision */}
            <div>
              <h2 className="text-3xl font-bold text-neutral-900 mb-4">Our Vision</h2>
              <p className="text-neutral-600 text-lg leading-relaxed mb-6">
                To be recognized as a leading organization that makes a transformative impact on society through innovative community development initiatives, health and wellness programs, and educational empowerment.
              </p>
              <p className="text-neutral-600 text-lg leading-relaxed">
                We envision a community where individuals have access to quality healthcare, education, and opportunities for sustainable development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16 md:py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Our Core Values" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Service',
                description: 'Dedicated to serving our community with compassion and dedication',
              },
              {
                title: 'Charity',
                description: 'Committed to helping those in need and supporting humanitarian causes',
              },
              {
                title: 'Fellowship',
                description: 'Building strong bonds of friendship and unity among our members',
              },
              {
                title: 'Integrity',
                description: 'Operating with transparency, honesty, and ethical principles',
              },
            ].map((value, i) => (
              <div key={i} className="bg-white rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 bg-primary-100 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-primary-600 font-bold text-lg">{i + 1}</span>
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">{value.title}</h3>
                <p className="text-neutral-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* History Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Our History" align="center" />

          <div className="bg-neutral-50 rounded-lg p-8">
            <p className="text-neutral-600 text-lg leading-relaxed mb-6">
              Lions Club Marasandra Bangalore was established with a vision to serve the community and create lasting positive change. Over the years, we have grown from a small group of dedicated individuals to a vibrant organization with hundreds of active members.
            </p>

            <p className="text-neutral-600 text-lg leading-relaxed mb-6">
              From organizing health camps to supporting educational initiatives, from environmental conservation to disaster relief efforts, we have touched countless lives and strengthened the social fabric of our community.
            </p>

            <p className="text-neutral-600 text-lg leading-relaxed">
              Today, we continue our legacy of service with renewed energy and commitment, working towards a more inclusive, equitable, and prosperous society.
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <CTASection
        title="Join Our Cause"
        description="Become part of a movement dedicated to creating positive social change. Together, we can make a difference."
        buttonText="Get Involved"
        buttonLink="/members"
        backgroundColor="primary"
      />

      <Footer />
    </>
  )
}
