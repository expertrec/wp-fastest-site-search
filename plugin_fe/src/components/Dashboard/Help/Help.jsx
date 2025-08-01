import React from 'react'
import './Help.css';
import { Faqs } from './Faqs/Faqs';
import Faq from 'react-faq-component';

const Help = () => {
  return (
    <div className='help'>
      <Faq data={Faqs} />
    </div>
  )
}

export default Help