import React from 'react'

const ButtonBlack = ({ children, disabled, onClick }) => {
  return (
    <div className='flex justify-center items-center'>
      <button
        className={`rounded-full py-3 px-20 ${
          disabled
            ? 'bg-gray-500 text-white cursor-not-allowed' // Change color when disabled
            : 'bg-[#323334] text-white'
        }`}
        disabled={disabled}
        onClick={!disabled ? onClick : undefined}
      >
        {children}
      </button>
    </div>
  )
}

export default ButtonBlack
