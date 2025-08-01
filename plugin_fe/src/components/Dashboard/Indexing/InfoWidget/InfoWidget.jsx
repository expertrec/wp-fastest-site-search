import React from 'react';
import './InfoWidget.css';
import Button from '@mui/material/Button';
import { InfoWidgetContentEcom } from './InfoWidgetContent/InfoWidgetContentEcom';
import { InfoWidgetContentCse } from './InfoWidgetContent/InfoWidgetContentCse';
import { useExpertrecEngineState } from '../../../../context/ExpertrecEngineContext';

export const InfoWidget = () => {
    return (
        <div className='InfoWidget_container'>
            <div className='InfoWidget_header'>
                <div className='InfoWidget_header_text'>
                    Ready To Use
                </div>
                <div className='InfoWidget_header_text'>
                    Create Your Own UI
                </div>
            </div>
            <div className='InfoWidget_body'>
                {(useExpertrecEngineState() === 'crawl' ? InfoWidgetContentCse : InfoWidgetContentEcom).map((content) => (
                    <div className='InfoWidget_body_item  padding-bottom--25' key={content.id}>
                        <div className='InfoWidget_body_item_icon'>
                            {content.icon}
                        </div>
                        <div className='InfoWidget_body_item_header'>
                            {content.title}
                        </div>
                        <div className='InfoWidget_body_item_text'>
                            {content.description}
                        </div>
                        <div className='InfoWidget_body_item_button'>
                            <a href={content.link} target='blank' rel="noreferrer">
                                <Button variant="contained">{content.button}</Button>
                            </a>
                        </div>
                    </div>
                ))}

            </div>
        </div>
    )
}