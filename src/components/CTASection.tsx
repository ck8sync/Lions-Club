import React from 'react'
import { ArrowRight } from 'lucide-react'

interface CTASectionProps {
  title: string
  description?: string
  buttonText: string
  buttonLink: string
  backgroundColor?: 'primary' | 'gold' | 'gradient'
}

export const CTASection: React.FC<CTASectionProps> = ({
  title,
  description,
  buttonText,
  buttonLink,
  backgroundColor = 'primary',
}) => {
  const bgClasses = {
    primary: 'bg-primary-500',
    gold: 'bg-gold-500',
    gradient: 'bg-gradient-to-r from-primary-500 to-gold-500',
  }

  return (
    <section className={`py-16 md:py-24 ${bgClasses[backgroundColor]} text-white relative overflow-hidden`}>
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48"></div>
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-white/5 rounded-full -ml-36 -mb-36"></div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
        {description && <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">{description}</p>}

        <a
          href={buttonLink}
          className="inline-flex items-center justify-center gap-2 px-8 py-3 bg-white text-primary-600 rounded-lg font-bold hover:shadow-lg transition-all hover:scale-105"
        >
          {buttonText}
          <ArrowRight size={20} />
        </a>
      </div>
    </section>
  )
}
