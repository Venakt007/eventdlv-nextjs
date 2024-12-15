export const saveEventToLocalStorage = (eventData) => {
  localStorage.setItem('eventData', JSON.stringify(eventData))
}

export const getEventFromLocalStorage = () => {
  const eventData = localStorage.getItem('eventData')
  return eventData ? JSON.parse(eventData) : null
}

export const clearEventFromLocalStorage = () => {
  localStorage.removeItem('eventData')
  localStorage.removeItem('currentStep')
  localStorage.removeItem('eventBannerImage')
}

export const saveCurrentStepToLocalStorage = (step) => {
  localStorage.setItem('currentStep', step.toString())
}

export const getCurrentStepFromLocalStorage = () => {
  const step = localStorage.getItem('currentStep')
  return step ? parseInt(step, 10) : 0
}
