import React from 'react'
import { Navigation, Hero, SectionHeader, EventCard, Footer } from '../components'
import settings from '../data/settings.json'
import eventsData from '../data/events.json'

export const Home: React.FC = () => {
  const featuredEvents = eventsData.events.filter((event) => event.featured).slice(0, 3)

  return (
    <>
      <Navigation />

      {/* Hero Section */}
      <Hero
        title={settings.heroTitle}
        subtitle={settings.heroSubtitle}
        backgroundImage="/images/hero/main-hero.jpg"
        cta={{
          text: 'Join Us Today',
          href: '/about',
        }}
        ctaSecondary={{
          text: 'Learn More',
          href: '#events',
        }}
      />

      {/* About Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <SectionHeader title="Who We Are" align="left" />
              <p className="text-neutral-600 text-lg leading-relaxed mb-6">
                Lions Club Marasandra Bangalore is a dedicated community service organization committed to
                making a positive impact in our society. With a focus on health, education, and community
                development, we work tirelessly to serve those in need.
              </p>
              <p className="text-neutral-600 text-lg leading-relaxed mb-8">
                Founded on the principles of fellowship, charity, and service, we believe in the power of
                collective action to create meaningful change in our community.
              </p>
              <a href="/about" className="inline-block px-6 py-3 bg-primary-500 text-white rounded-lg font-bold hover:bg-primary-600 transition-colors">
                Discover Our Mission
              </a>
            </div>
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img src="/images/hero/about-section.jpg" alt="About Lions Club" className="w-full h-96 object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events Section */}
      <section id="events" className="py-16 md:py-24 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Upcoming Events" subtitle="Join us for meaningful community initiatives and service activities" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredEvents.map((event) => (
              <EventCard key={event.id} {...event} />
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="/events" className="inline-block px-6 py-3 bg-primary-500 text-white rounded-lg font-bold hover:bg-primary-600 transition-colors">
              View All Events
            </a>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Our Impact" subtitle="Making a difference in the lives of thousands" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { number: '500+', label: 'Active Members' },
              { number: '1000+', label: 'Lives Impacted' },
              { number: '50+', label: 'Projects Completed' },
              { number: '₹50L+', label: 'Funds Raised' },
            ].map((stat, i) => (
              <div key={i} className="text-center p-6 bg-neutral-50 rounded-lg hover:shadow-md transition-shadow">
                <div className="text-4xl font-bold text-primary-600 mb-2">{stat.number}</div>
                <div className="text-neutral-600 font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  )
}
