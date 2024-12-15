import React from 'react'

export default function StepNavigation({ currentStep, setCurrentStep }) {
  const steps = [1, 2, 3, 4, 5, 6]

  const handleStepClick = (step) => {
    setCurrentStep(step) // Update the current step when clicked
  }

  return (
    <div className='flex items-center justify-center my-4 px-4 sm:px-8 md:px-12 lg:px-20'>
      {steps.map((step, idx) => (
        <React.Fragment key={step}>
          <div className='flex items-center'>
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center border-2 ${
                currentStep === step
                  ? 'border-amber-300 text-amber-300'
                  : currentStep > step
                  ? 'bg-[#96B9B5] text-white'
                  : 'text-gray-500 border-gray-500'
              } cursor-pointer`} // Added cursor-pointer here
              onClick={() => handleStepClick(step)} // Add onClick handler
            >
              {currentStep > step ? '✓' : step}
            </div>
          </div>
          {idx < steps.length - 1 && (
            <div
              className={`flex-1 ${
                currentStep > step ? 'bg-[#515151]' : 'bg-gray-400'
              }`}
              style={{ height: '1px' }}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  )
}
