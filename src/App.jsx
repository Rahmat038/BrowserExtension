import React, { useState } from 'react'
import ExtensionListTopHeader from "./Component/Modules/ExtensionListTopHeader"
import HeaderModule from "./Component/Modules/HeaderModule"
import ExtensionListComp from './Component/Modules/ExtensionListComp'

function App() {
    const [currentBtn, setCurrentBtn] = useState('All')
  return (
    <main className="w-full max-w-[375px] lg:w-full lg:max-w-[1440px] mx-auto py-4 px-6 h-auto bg-[#d6e2f5]">
      <HeaderModule />
      <ExtensionListTopHeader currentBtn={currentBtn} setCurrentBtn={setCurrentBtn} />
      <ExtensionListComp currentBtn={currentBtn} />
    </main>
  )
    
      
}

export default App




