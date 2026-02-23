"use client"
import { Fragment } from 'react'
import { days, schedule } from '../lib/DataSchedule'
import { AnimatedLink } from './AnimatedLink'

const Schedule = () => {
  return (
    <div>
        <div className="max-w-7xl mx-auto px-4 text-center">
        <h2 className="text-4xl font-light mb-4 text-[#C69C4D]">Weekly Schedule</h2>
        <p className="mb-12 text-sm text-gray-500">
          Advanced Booking Is Recommended
        </p>

        <div className="h-[41vh] overflow-auto">
          <div className="grid grid-cols-[5rem_repeat(7,minmax(120px,1fr))] w-max sm:w-full">            
            <div className="p-4 border-b border-r text-[#C69C4D]/60"></div>
            {days.map((day) => (
              <div
                key={day}
                className="p-4 text-sm text-[#C69C4D]/60 border-b border-r bg-[#F4EFE8]"
              >
                {day}
              </div>
            ))}

            {schedule.map((row) => (
              <Fragment key={row.time}>
                <div className="p-4 text-sm border-r border-b text-[#C69C4D]/60 bg-[#F4EFE8]">
                  {row.time}
                </div>

                {row.events.map((event, i) => (
                  <div
                    key={i}
                    className="relative h-20 border-b border-r border-[#C69C4D]/60 p-2"
                  >
                    {event && (
                      <div
                        className={`${event.color} ${event.height} rounded-md flex items-center px-2 text-xs`}
                      >
                        {event.title}
                      </div>
                    )}
                  </div>
                ))}
              </Fragment>
            ))}
          </div>
        </div>
        <div className="mt-8 flex flex-end">
          <AnimatedLink href='https://drive.google.com/file/d/1HOiTV2UmmH4joOGKhwJhYdPIeN3Y9NfK/view' variant='wipe' className='uppercase text-[#C69C4D]'>Download PDF</AnimatedLink>
        </div>
      </div>
    </div>
  )
}

export default Schedule