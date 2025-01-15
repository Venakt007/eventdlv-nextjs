import eventDTLLogo from "assets/eventdtl/EventDTL-Logo-white.png"
import Image from "next/image"
import Link from "next/link"
import { Instagram, Linkedin, Twitter, Facebook } from "lucide-react"
import { footerData } from "utils/footerData"

const Footer = () => {
  return (
    <footer className="bg-dark mt-4 text-white py-4 px-4 flex flex-col  w-full font-sans">
      {/* Dynamic Column Rendering */}
      <div className="w-full flex flex-wrap justify-around mt-4">
        {/* Logo and Social Links Row */}
        <div className="flex flex-col p-2 md:w-1/5 w-full items-center sm:border-r border-white ">
          <Link href="/">
            <Image
              src={eventDTLLogo}
              alt="Event DTL Logo"
              className="w-28 h-auto"
            />
          </Link>
          <div className="text-center  space-y-2 mt-12 md:mt-28">
            <p>Follow us on</p>
            <div className="flex justify-start md:justify-start space-x-4">
              <a href="#">
                <Facebook size={24} />
              </a>
              <a href="#">
                <Instagram size={24} />
              </a>
              <a href="#">
                <Linkedin size={24} />
              </a>
              <a href="#">
                <Twitter size={24} />
              </a>
            </div>
          </div>
        </div>
        {footerData.map((column, index) => (
          <div
            key={index}
            className="flex flex-col md:pl-10 md:w-1/5 w-1/2 md:last:pr-6 "
          >
            <h3 className="font-bold text-lg mb-2">{column.title}</h3>
            <ul className="space-y-3">
              {column.items.map((item, idx) => (
                <li key={idx}>
                  <Link href={item.href}>{item.name}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Divider Line */}
      <div className="border-t border-white w-full my-4"></div>

      {/* Copyright */}
      <div className="text-center text-sm font-medium leading-6">
        <p>2024, Copyrights @ EventDTL Pvt.Ltd. All Rights Reserved</p>
      </div>
    </footer>
  )
}

export default Footer
