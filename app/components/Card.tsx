import React, { FC } from 'react'
import { AnimatedLink } from './AnimatedLink'
import { cardProps } from '../types/global'


const Card: FC<cardProps> = ({ children, title, description, link, duration }) => {
  return (
    <div className="shrink-0 w-100">      
      <div className="w-full">
        {children}
      </div>
      <div className="space-y-2">
        {duration && <p className="text-xs px-4 py-2 w-fit mt-2 bg-[#EDE6D8] rounded-lg">{duration}</p>}
        <h3 className="text-2xl text-[#C69C4D] uppercase tracking-wide">
          {title}
        </h3>
        <p className="text-base leading-relaxed text-neutral-700">
          {description}
        </p>
        {link && (
          <AnimatedLink href={link} variant="wipe" className="uppercase text-[#C69C4D] mb-1">
            Discover
          </AnimatedLink>
        )}
      </div>
    </div>
  )
}

export default Card