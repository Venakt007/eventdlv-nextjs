import eventDTLLogo from 'assets/eventdtl/EventDTL-Logo-white.png'
import Image from 'next/image'
import Link from 'next/link'
import { Instagram, Linkedin, Twitter, Facebook } from 'lucide-react'
import { footerData } from 'utils/footerData'

const Footer = () => {
  return (
    <footer className='bg-dark text-white py-4 px-4 flex flex-col items-center w-full font-sans'>
      {/* Wrapper for the First Row */}
      <div className='w-full pr-12'>
        {/* First Row: Logo, Social Links, and Columns */}
        <div className='flex flex-wrap justify-between gap-6 mb-4'>
          {/* Logo and Social Links */}
          <div className='flex flex-col items-center space-y-28 border-r border-white p-12'>
            <Link href='/'>
              <Image
                src={eventDTLLogo}
                alt='Event DTL Logo'
                className='w-28 h-auto'
              />
            </Link>
            <div className='text-center space-y-2'>
              <p>Follow us on</p>
              <div className='flex justify-center space-x-4'>
                <a href='#'>
                  <Facebook size={24} />
                </a>
                <a href='#'>
                  <Instagram size={24} />
                </a>
                <a href='#'>
                  <Linkedin size={24} />
                </a>
                <a href='#'>
                  <Twitter size={24} />
                </a>
              </div>
            </div>
          </div>

          {/* Dynamic Column Rendering */}
          {footerData.map((column, index) => (
            <div key={index} className='flex flex-col p-2 last:pr-6'>
              <h3 className='font-semibold text-lg mb-2'>{column.title}</h3>
              <ul className='space-y-3'>
                {column.items.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Divider Line */}
      <div className='border-t border-white w-full mb-4'></div>

      {/* Second Row: Copyright */}
      <div className='text-center text-sm font-medium leading-6'>
        <p>2024, Copyrights @ EventDTL Pvt.Ltd. All Rights Reserved</p>
      </div>
    </footer>
  )
}

export default Footer
