// GoogleMap.js
import React from 'react'

const GoogleMap = ({ locationLink }) => {
  return (
    <div className=''>
      <iframe
        src={locationLink}
        width='1200'
        height='800'
        style={{ border: 0 }}
        allowFullScreen
        loading='lazy'
        referrerPolicy='no-referrer-when-downgrade'
        className='w-full h-full'
        title='Google Map'
      ></iframe>
    </div>
  )
}

export default GoogleMap
