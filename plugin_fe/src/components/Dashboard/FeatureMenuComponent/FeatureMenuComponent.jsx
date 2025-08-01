import React from 'react';
import Button from '@mui/material/Button';
import { BiSupport } from 'react-icons/bi';

const FeatureMenuComponent = (props) => {
    return (
        <div className="feature">
            <h2>{props.header}</h2>
            <div className="feature-item-wrapper">
                {props.data.map((item) => (
                    <div className="feature-item-content" key={item.id}>
                        <div className="feature-content">
                            <h3 className='feature-title'>{item.title}</h3>
                            <div className="feature-item-content-icon">
                                {item.icon}
                            </div>
                            <p className="feature-item-content-text">{item.description}</p>
                            {props.support ?
                                <Button href={item.link} target='blank' rel="noreferrer" className='ai-feature-support'
                                    variant="outlined" startIcon={<BiSupport />} >Contact Support</Button>
                                :
                                <a href={item.link} target='blank' rel="noreferrer" className='feature-link'>Take me there</a>
                            }
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}

export default FeatureMenuComponent;
