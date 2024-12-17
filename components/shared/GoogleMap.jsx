// GoogleMap.js
import React from 'react'

const GoogleMap = ({ locationLink }) => {
  return (
    <div className=''>
      <iframe
        src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60534.95510903349!2d73.75638821933019!3d18.50924840321973!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c06270d9c449%3A0x4dafe38a7311bb86!2sCOEP%20Auditorium%20Hall%2CShivajinagar%2CPune!5e0!3m2!1sen!2sin!4v1727109799316!5m2!1sen!2sin'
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
