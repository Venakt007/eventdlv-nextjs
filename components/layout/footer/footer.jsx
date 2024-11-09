// components/Footer.js
const Footer = () => {
  return (
   <footer className='bg-gray-900 text-white p-4 flex flex-col items-center w-full font-sans'>
      {/* First Container: Logo */}
      <div className='flex justify-center md:ms-10 mb-2'>
        <h2 className='text-2xl font-semibold'>
          EVENT<span className='text-teal-400'>DTL</span>
        </h2>
      </div>

      {/* Second Container: Links with Bullet Points */}
      <div className='flex flex-col items-center mb-2'>
        <ul className='flex flex-wrap justify-center list-disc gap-6 p-0 m-0'>
          <li className='mb-2'>Need Help</li>
          <li className='mb-2'>About Us</li>
          <li className='mb-2'>Contact Us</li>
          <li className='mb-2'>FAQs</li>
          <li className='mb-2'>Terms of Condition</li>
          <li className='mb-2'>Career</li>
          <li className='mb-2'>Blog</li>
          <li className='mb-2'>Privacy Policy</li>
          <li className='mb-2'>Contact Support</li>
        </ul>
      </div>

      {/* Third Container: Copyright */}
      <div className='text-center text-sm font-medium leading-6 border-t border-gray-500 pt-2 w-11/12'>
        <p>2024, Copyrights @ EventDTL Pvt.Ltd. All Rights Reserved</p>
      </div>
    </footer>
  )
}

export default Footer
