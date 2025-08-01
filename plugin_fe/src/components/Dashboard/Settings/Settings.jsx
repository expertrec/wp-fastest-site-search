import React from 'react';
import './Settings.css';
import { Layout } from './Layout/Layout';
import { SearchBar } from './SearchBar/SearchBar';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { useIsWoocommerceContextState } from '../../../context/IsWoocommerceContext';
import { useExpertrecEngineState } from '../../../context/ExpertrecEngineContext';
import { FeaturesCse } from '../Features/FeaturesCse';
import { FeaturesEcom } from '../Features/FeaturesEcom';
import StaticSettingsFeatures from './StaticSettingsFeatures/StaticSettingsFeatures';
import ShortCode from './ShortCode/ShortCode';

function CustomTabPanel(props) {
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

CustomTabPanel.propTypes = {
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

const Settings = () => {
  const [value, setValue] = React.useState(0);

  const isWoocommerce = useIsWoocommerceContextState();
  const expertrecEngine = useExpertrecEngineState();

  const settingfeatureData = expertrecEngine === 'db' ? FeaturesEcom : FeaturesCse;

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab label="Search Bar" {...a11yProps(0)} />
          <Tab label="Shortcode" {...a11yProps(1)} />
          <Tab label="Layout" {...a11yProps(2)} />
          <Tab label="Filters" {...a11yProps(3)} />
          {isWoocommerce && <Tab label="Theme" {...a11yProps(4)} />}
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <SearchBar />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <ShortCode />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={2}>
        <Layout />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={3}>
        <StaticSettingsFeatures data={settingfeatureData.facets} />
      </CustomTabPanel>
      <CustomTabPanel value={value} index={4}>
        <StaticSettingsFeatures data={settingfeatureData.theme} />
      </CustomTabPanel>
    </Box>
  );
}

export default Settings