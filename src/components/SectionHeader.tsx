import React from 'react'

interface SectionHeaderProps {
  title: string
  subtitle?: string
  align?: 'left' | 'center' | 'right'
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  subtitle,
  align = 'center',
}) => {
  const alignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right',
  }

  return (
    <div className={`mb-12 ${alignClasses[align]}`}>
      <h2 className="text-3xl md:text-4xl font-bold text-neutral-900 mb-4 relative">
        {title}
        <span className="absolute bottom-0 left-0 w-16 h-1 bg-gradient-to-r from-primary-500 to-gold-500 rounded-full"></span>
      </h2>
      {subtitle && <p className="text-lg text-neutral-600 mt-8 max-w-2xl mx-auto">{subtitle}</p>}
    </div>
  )
}
