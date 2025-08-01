import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import ProductAttribute from './ProductAttribute/ProductAttribute';
import MetaKey from './MetaKey/MetaKey';
import './Field.css';
import { useIsWoocommerceContextState } from '../../../context/IsWoocommerceContext';

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ p: 3 }}>
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

export default function Field(props) {

  const isWooCommerceActive = useIsWoocommerceContextState();

  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        {isWooCommerceActive ?
          <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
            <Tab label="Product Attributes" {...a11yProps(0)} />
            <Tab label="MetaData" {...a11yProps(1)} />
          </Tabs>
          :
          <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
            <Tab label="MetaData" {...a11yProps(0)} />
          </Tabs>
        }
      </Box>

      {isWooCommerceActive ?
        <>
          <TabPanel value={value} index={0}>
            <ProductAttribute handleMenuListState={props.handleMenuListState} />
          </TabPanel>
          <TabPanel value={value} index={1}>
            <MetaKey handleMenuListState={props.handleMenuListState} />
          </TabPanel>
        </>
        :
        <>
          <TabPanel value={value} index={0}>
            <MetaKey handleMenuListState={props.handleMenuListState} />
          </TabPanel>
        </>
      }
    </Box>
  );
}
