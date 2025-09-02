import React, { useState } from 'react';
import ExtensionListTopHeader from './ExtensionListTopHeader';
import GridComponent from './GridComponent';

const ExtensionListComp = ({currentBtn}) => {
    
  return (
    <section className="flex flex-col gap-5">
      <GridComponent currentBtn={currentBtn}/>
    </section>
  );
};

export default ExtensionListComp;