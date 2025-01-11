import React from 'react'

const ButtonBlack = ({ children, disabled, onClick, type = 'button' }) => {
  return (
    <div className='flex justify-center items-center'>
      <button
        type={type}
        className={`rounded-full py-3 px-20 ${
          disabled
            ? 'bg-gray-500 text-white cursor-not-allowed'
            : 'bg-[#323334] text-white hover:bg-black'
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
