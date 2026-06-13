import React from 'react'

interface HeroProps {
  title: string
  subtitle?: string
  backgroundImage?: string
  cta?: {
    text: string
    href: string
  }
  ctaSecondary?: {
    text: string
    href: string
  }
}

export const Hero: React.FC<HeroProps> = ({
  title,
  subtitle,
  backgroundImage,
  cta,
  ctaSecondary,
}) => {
  const bgStyle = backgroundImage
    ? {
        backgroundImage: `linear-gradient(rgba(0, 51, 160, 0.7), rgba(0, 51, 160, 0.7)), url('${backgroundImage}')`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }
    : {
        background: 'linear-gradient(135deg, #0033A0 0%, #001f66 100%)',
      }

  return (
    <section className="relative py-20 md:py-32 text-white overflow-hidden" style={bgStyle}>
      {/* Decorative shapes */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-gold-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow"></div>
      <div className="absolute -bottom-8 -left-8 w-72 h-72 bg-primary-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse-slow animation-delay-2000"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 animate-slide-up">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg md:text-xl text-white/90 mb-8 animate-slide-up animation-delay-100">
              {subtitle}
            </p>
          )}

          {/* CTA Buttons */}
          {(cta || ctaSecondary) && (
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10 animate-slide-up animation-delay-200">
              {cta && (
                <a
                  href={cta.href}
                  className="px-8 py-3 bg-gold-500 text-white rounded-lg font-bold hover:bg-gold-600 transition-colors shadow-lg hover:shadow-xl"
                >
                  {cta.text}
                </a>
              )}
              {ctaSecondary && (
                <a
                  href={ctaSecondary.href}
                  className="px-8 py-3 bg-white/20 backdrop-blur-sm text-white rounded-lg font-bold border border-white/30 hover:bg-white/30 transition-colors"
                >
                  {ctaSecondary.text}
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
