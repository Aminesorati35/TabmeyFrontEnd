import React from 'react'

const DateConverter = ({selectedDate}) => {
  return (
    <>
      {new Date(selectedDate).toLocaleDateString('fr-Fr',{
                      weekday: "long",
                      day: "numeric",
                      month: "short",
                      })}
    </>
  )
}

export default DateConverter
