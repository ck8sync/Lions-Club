import React from 'react'
import { Navigation, Hero, SectionHeader, EventCard, Footer } from '../components'
import eventsData from '../data/events.json'

export const Events: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = React.useState<string | null>(null)

  const categories = Array.from(new Set(eventsData.events.map((e) => e.category)))

  const filteredEvents = selectedCategory
    ? eventsData.events.filter((event) => event.category === selectedCategory)
    : eventsData.events

  return (
    <>
      <Navigation />

      {/* Hero */}
      <Hero
        title="Our Events"
        subtitle="Join us for community service activities, health camps, and meaningful initiatives"
        backgroundImage="/images/hero/events-hero.jpg"
      />

      {/* Events Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader title="Upcoming & Past Events" subtitle="Discover our community service initiatives" />

          {/* Category Filter */}
          <div className="mb-12 flex flex-wrap gap-4 justify-center">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                selectedCategory === null
                  ? 'bg-primary-500 text-white'
                  : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
              }`}
            >
              All Events
            </button>
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                  selectedCategory === category
                    ? 'bg-primary-500 text-white'
                    : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Events Grid */}
          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredEvents.map((event) => (
                <EventCard key={event.id} {...event} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-neutral-600 text-lg">No events found in this category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Event CTA */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-primary-500 to-gold-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Want to Participate?</h2>
          <p className="text-lg text-white/90 mb-8">Reach out to us to learn more about upcoming events or to organize a community service activity.</p>
          <a href="mailto:info@lionsclubmarasandra.org" className="inline-block px-6 py-3 bg-white text-primary-600 rounded-lg font-bold hover:shadow-lg transition-all">
            Contact Us
          </a>
        </div>
      </section>

      <Footer />
    </>
  )
}
