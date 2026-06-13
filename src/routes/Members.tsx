import React from 'react'
import { Navigation, Hero, SectionHeader, MemberCard, Footer } from '../components'
import membersData from '../data/members.json'

export const Members: React.FC = () => {
  return (
    <>
      <Navigation />

      {/* Hero */}
      <Hero
        title="Our Members"
        subtitle="Meet the dedicated individuals driving our mission forward"
        backgroundImage="/images/hero/members-hero.jpg"
      />

      {/* Members Grid */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Leadership Team" subtitle="Dedicated servants committed to community service" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {membersData.members.map((member) => (
              <MemberCard key={member.id} {...member} />
            ))}
          </div>
        </div>
      </section>

      {/* Membership Info */}
      <section className="py-16 md:py-24 bg-neutral-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Join Our Club" align="center" />

          <div className="bg-white rounded-lg shadow-lg p-8">
            <p className="text-neutral-600 text-lg leading-relaxed mb-6">
              We welcome individuals passionate about community service and making a positive impact. Lions Club
              members come from diverse backgrounds but share a common commitment to serving others.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
              {[
                {
                  title: 'Who Can Join?',
                  content: 'Anyone aged 18+ with a genuine interest in community service and a commitment to our core values of service, fellowship, and integrity.',
                },
                {
                  title: 'What We Do',
                  content: 'We engage in community service projects, health initiatives, educational programs, and environmental conservation efforts.',
                },
              ].map((item, i) => (
                <div key={i}>
                  <h3 className="text-xl font-bold text-primary-600 mb-3">{item.title}</h3>
                  <p className="text-neutral-600">{item.content}</p>
                </div>
              ))}
            </div>

            <div className="text-center">
              <a
                href="mailto:info@lionsclubmarasandra.org?subject=Membership%20Inquiry"
                className="inline-block px-6 py-3 bg-primary-500 text-white rounded-lg font-bold hover:bg-primary-600 transition-colors"
              >
                Contact Us for Membership
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
