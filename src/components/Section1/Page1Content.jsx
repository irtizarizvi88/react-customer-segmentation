import React from 'react'
import RightContent from './RightContent.jsx'
import LeftContent from "./LeftContent.jsx"

const Page1Content = (props) => {
  return (
    <div className='pb-16 pt-6 flex items-center gap-10 h-[90vh] '>
        <LeftContent />
        <RightContent users={props.users} />
    </div>
  )
}

export default Page1Content