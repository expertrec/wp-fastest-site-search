import React from 'react';
import './ShortCode.css';
import CopyToClipboard from 'react-copy-to-clipboard';
import { useSnackbar } from 'notistack';
import { FaRegCopy } from "react-icons/fa";
import { useExpertrecEngineState } from '../../../../context/ExpertrecEngineContext';


const ShortCode = () => {

    const { enqueueSnackbar } = useSnackbar();

    const expertrecEngine = useExpertrecEngineState();

    // Function to handle the copy to clipboard action
    const handleCopy = () => {
        enqueueSnackbar('Shortcode copied to clipboard!');
    };

    return (
        <div id='exp-shortcode'>
            <h2>Place the following Shortcode where you want the ExpertRec Search Bar</h2>
            <div id="exp-shortcode-code" >
                <input type="text" value='[expertrec_search_bar]' readOnly />
                <CopyToClipboard text='[expertrec_search_bar]' onCopy={handleCopy} style={{ cursor: 'pointer' }}>
                    <FaRegCopy />
                </CopyToClipboard>
            </div>
            <div id="exp-shortcode-info">
                <p style={{ fontSize: '16px' }} ><b> Note: </b>Customize this search box using the CSS below</p>
                <ul id="exp-shortcode-info-list">
                    {expertrecEngine === 'db' && <li className='exp-shortcode-info-selector'>.er_shortcode .expertrec_search_box_container</li>}
                    <li className='exp-shortcode-info-selector'>.er_shortcode .expertrec_search_button</li>
                    <li className='exp-shortcode-info-selector'>.er_shortcode .expertrec_search_input_box</li>
                </ul>
            </div>

            <div id="exp-shortcode-usage">
                <h2>Usage</h2>
                <div id="exp-shortcode-usage-code-wrapper">
                    <div id="exp-shortcode-usage-code">
                        <code>
                            .er_shortcode .expertrec_search_input_box &#123; <br />
                            &nbsp;&nbsp;&nbsp;&nbsp;background-color: green;
                            {expertrecEngine === 'crawl' && <><br />&nbsp;&nbsp;&nbsp;&nbsp;width: 300px;</>}
                            <br />&nbsp;&#125;
                        </code>
                    </div>
                    <div id="exp-shortcode-usage-code">
                        <code>
                            .er_shortcode .expertrec_search_button &#123; <br />
                            &nbsp;&nbsp;&nbsp;&nbsp;background-color: blue;
                            <br />&nbsp;&#125;
                        </code>
                    </div>
                    {expertrecEngine === 'db' &&
                        <div id="exp-shortcode-usage-code">
                            <code>
                                .er_shortcode .expertrec_search_box_container &#123; <br />
                                &nbsp;&nbsp;&nbsp;&nbsp;width: 300px;
                                <br />&nbsp;&#125;
                            </code>
                        </div>
                    }
                </div>
            </div>
        </div>
    )
}

export default ShortCode