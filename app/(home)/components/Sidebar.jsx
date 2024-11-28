import ButtonBlack from '@/components/ui/ButtonBlack'
import Link from 'next/link'
import React from 'react'

import Vector from 'assets/icons/Vector.svg'
import leftbutton from 'assets/icons/chevron-left.svg'
import rightbutton from 'assets/icons/chevron-right.svg'
import Image from 'next/image'

const Sidebar = ({ title, children }) => {
  const scrollContainer = (direction) => {
    const container = document.getElementById('events-container2')
    if (container) {
      const scrollAmount = 50
      container.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      })
    } else {
      console.error('Scroll container not found')
    }
  }

  return (
    <div className='common-container'>
      <h1 className='text-black text-4xl font-light'>{title}</h1>
      <div className='events-wrapper mb-10'>
        <div id='events-container' className='group-container'>
          <div>{children}</div>
        </div>
        <div className='button-container'>
          <Link href='/category/allevent'>
            <ButtonBlack icon={Vector} className='button'>
              View All
            </ButtonBlack>
          </Link>

          <div className='button-div'>
            <button
              className='left-button'
              onClick={() => scrollContainer('left')}
            >
              <Image src={leftbutton} alt='Scroll Left' />
            </button>
            <button
              className='right-button'
              onClick={() => scrollContainer('right')}
            >
              <Image src={rightbutton} alt='Scroll Left' />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar
