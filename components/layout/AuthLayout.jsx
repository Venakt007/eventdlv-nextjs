import Image from 'next/image';
import bgImage from 'assets/bg-images/cover1.png'; // Adjust the path if necessary

const AuthLayout = ({ children }) => {
  return (
    <div className='relative min-h-screen flex items-center justify-center p-5 font-sans font-semibold'>
      <Image
        src={bgImage}
        alt="Background"
        layout="fill"
        objectFit="cover"
        className="absolute top-0 left-0 z-0"
      />
      <div
        className='absolute top-0 left-0 w-full h-full'
        style={{ backgroundColor: 'white', opacity: 0.8 }}
      ></div>
      <div
        className='bg-white w-full max-w-lg p-10 shadow-lg relative z-10 bottom-3'
        style={{ borderRadius: '77px' }}
      >
        {children}
      </div>
    </div>
  );
}

export default AuthLayout;