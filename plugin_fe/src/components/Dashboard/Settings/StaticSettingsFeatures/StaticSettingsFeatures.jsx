import React from 'react';

const StaticSettingsFeatures = (props) => {

    return (
        <div className='configurations'>
            <div className='configurations_widget configurations_widget_features_width'>
                <div className="configurations_widget_header">
                    <h2>{props.data.title}</h2>
                </div>
                <div>
                    <div className='configurations_widget_features_icon' >
                        {props.data.icon}
                    </div>
                    <p className='configurations_widget_features_desc'>{props.data.description}</p>
                    <a href={props.data.link} target='blank' rel="noreferrer" className='feature-link'>Take me there</a>
                </div>
            </div>
        </div>
    )
}

export default StaticSettingsFeatures