import React from 'react'
import { Calendar, Clock, MapPin, Users } from 'lucide-react'

interface EventCardProps {
  title: string
  date: string
  time: string
  location: string
  description: string
  image: string
  category: string
  attendees: number
  featured?: boolean
}

export const EventCard: React.FC<EventCardProps> = ({
  title,
  date,
  time,
  location,
  description,
  image,
  category,
  attendees,
  featured = false,
}) => {
  const eventDate = new Date(date)
  const isUpcoming = eventDate > new Date()

  return (
    <div
      className={`bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 ${featured ? 'md:col-span-2 lg:col-span-1' : ''}`}
    >
      {/* Image Container */}
      <div className="relative overflow-hidden bg-neutral-200 h-48">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
          loading="lazy"
          onError={(e) => {
            ;(e.target as HTMLImageElement).src =
              'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 400 300%22%3E%3Crect fill=%22%23e0e0e0%22 width=%22400%22 height=%22300%22/%3E%3Ctext x=%2250%25%22 y=%2250%25%22 font-size=%2248%22 fill=%22%23999%22 text-anchor=%22middle%22 dy=%22.3em%22%3EImage Not Found%3C/text%3E%3C/svg%3E'
          }}
        />

        {/* Status Badge */}
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${isUpcoming ? 'bg-gold-500 text-white' : 'bg-neutral-500 text-white'}`}>
            {isUpcoming ? 'Upcoming' : 'Past Event'}
          </span>
        </div>

        {/* Category Badge */}
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary-500 text-white">
            {category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-neutral-900 mb-4">{title}</h3>

        {/* Event Details */}
        <div className="space-y-3 mb-4 text-sm text-neutral-600">
          <div className="flex items-start gap-2">
            <Calendar size={16} className="mt-0.5 flex-shrink-0 text-primary-500" />
            <span>{eventDate.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <div className="flex items-start gap-2">
            <Clock size={16} className="mt-0.5 flex-shrink-0 text-primary-500" />
            <span>{time}</span>
          </div>
          <div className="flex items-start gap-2">
            <MapPin size={16} className="mt-0.5 flex-shrink-0 text-primary-500" />
            <span>{location}</span>
          </div>
          <div className="flex items-start gap-2">
            <Users size={16} className="mt-0.5 flex-shrink-0 text-primary-500" />
            <span>{attendees} expected attendees</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-neutral-600 text-sm mb-4 line-clamp-2">{description}</p>

        {/* CTA Button */}
        <a
          href="#"
          className="inline-block px-4 py-2 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition-colors"
        >
          Learn More
        </a>
      </div>
    </div>
  )
}
