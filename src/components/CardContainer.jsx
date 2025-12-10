import React from 'react'

const CardContainer = ({title, children}) => {
  return (
    <div className='card shadow-sm p-4 mb-4 hover-card'>
        {title && <h4 className='mb-3'>{title}</h4>}
        {children}
    </div>
  )
}

export default CardContainer