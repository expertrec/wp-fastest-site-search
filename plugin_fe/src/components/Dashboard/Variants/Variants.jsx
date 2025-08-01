import React, { useEffect, useState } from 'react';
import './Variants.css';
import PaletteIcon from '@mui/icons-material/Palette';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import VariantsDialog from './VariantsDialog/VariantsDialog';
import { styled } from '@mui/material/styles';
import { useSnackbar } from 'notistack';
import Loading from '../../../utils/Loading';
import { useSiteUrl } from '../../../context/GetSiteUrlContext';

const IOSSwitch = styled((props) => (
  <Switch focusVisibleClassName=".Mui-focusVisible" disableRipple {...props} />
))(({ theme }) => ({
  width: 42,
  height: 26,
  padding: 0,
  '& .MuiSwitch-switchBase': {
    padding: 0,
    margin: 2,
    transitionDuration: '300ms',
    '&.Mui-checked': {
      transform: 'translateX(16px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        backgroundColor: theme.palette.mode === 'dark' ? '#2ECA45' : '#65C466',
        opacity: 1,
        border: 0,
      },
      '&.Mui-disabled + .MuiSwitch-track': {
        opacity: 0.5,
      },
    },
    '&.Mui-focusVisible .MuiSwitch-thumb': {
      color: '#33cf4d',
      border: '6px solid #fff',
    },
    '&.Mui-disabled .MuiSwitch-thumb': {
      color:
        theme.palette.mode === 'light'
          ? theme.palette.grey[100]
          : theme.palette.grey[600],
    },
    '&.Mui-disabled + .MuiSwitch-track': {
      opacity: theme.palette.mode === 'light' ? 0.7 : 0.3,
    },
  },
  '& .MuiSwitch-thumb': {
    boxSizing: 'border-box',
    width: 22,
    height: 22,
  },
  '& .MuiSwitch-track': {
    borderRadius: 26 / 2,
    backgroundColor: theme.palette.mode === 'light' ? '#E9E9EA' : '#39393D',
    opacity: 1,
    transition: theme.transitions.create(['background-color'], {
      duration: 500,
    }),
  },
}));


const Variants = (props) => {

  const [indexVariants, setIndexVariants] = useState();
  const [loading, setLoading] = useState();
  const [dialog, setDialog] = useState(false);
  const [dialogTitle, setDialogTitle] = useState();

  const { enqueueSnackbar } = useSnackbar();
  const siteUrl = useSiteUrl();
  const API_URL = siteUrl.apiUrl;

  useEffect(() => {
    fetch(API_URL + 'expertrec_get_indexvariants')
      .then(response => response.json())
      .then(data => {
        console.log('Sucessfully fetched expertrec_get_index_variants', data);
        setIndexVariants(data);
      })
      .catch(error => {
        console.error('Error while fetching wexpertrec_get_index_variants', error);
      });
  }, []);

  function handleIndexVariantsChange(isChecked) {
    console.log('heelo', isChecked)
    setLoading(true)
    if (isChecked) {
      indexingVariantsTrue();
      setIndexVariants(isChecked);
    } else {
      indexingVariantsFalse();
      setIndexVariants(isChecked);
    }
  }

  function indexingVariantsTrue() {
    fetch(API_URL + 'expertrec_set_indexvariants')
      .then(response => response.json())
      .then(data => {
        console.debug('Sucessfully set indexing variants', data);
        enqueueSnackbar('Successfully Included Variants in Indexing', { variant: 'success' });
        setLoading(false);
        setDialogTitle('include');
        setDialog(true);
      }
      )
      .catch(error => {
        console.error('Error while setting indexing variants', error);
        enqueueSnackbar('Failed to update Search Bar option', { variant: 'error' });
      });

  }

  function indexingVariantsFalse() {
    fetch(API_URL + 'expertrec_reset_indexvariants')
      .then(response => response.json())
      .then(data => {
        console.debug('Sucessfully set indexing variants', data);
        enqueueSnackbar('Successfully Excluded Variants in Indexing', { variant: 'success' });
        setLoading(false);
        setDialogTitle('exclude');
        setDialog(true);
      }
      )
      .catch(error => console.error('Error while resetting indexing variants', error));
  }

  const handleStateChange = (newState) => {
    setDialog(newState);
  };

  if (indexVariants === undefined) {
    return (
      <div className="show-loading-center">
        <Loading />
      </div>
    );
  }

  return (
    <>
      <div className='variants-info'>
        <div className='d-flex'>
          <div className='variants-icon'>
            <PaletteIcon />
          </div>
          <div className='variants-text'>
            <div className='variants-text-title' >
              Want to display variants?
            </div>
            <div className='variants-text-info'>
              The <b>Variants display</b> feature enables you to showcase color swatches, sizes, styles, and more in the search results.
            </div>
          </div>
        </div>
      </div>
      <div className='variants-switch'>
        <FormControlLabel
          control={<IOSSwitch sx={{ m: 1 }} />}
          checked={indexVariants}
          label="Include Variants Data in Indexing"
          labelPlacement="start"
          onChange={(event) => handleIndexVariantsChange(event.target.checked)}
          id='variants-switch-control'
        />
        <div className='variants-text-support'>
          If you want to include variant data in search results, please contact our <a href="https://cloudinfra.freshdesk.com/support/tickets/new" target="_blank" rel="noreferrer">support</a> team.
        </div>
      </div>
      <div className='variants-loading'>
        {loading &&
          <Loading />
        }
      </div>
      <VariantsDialog handleClickOpen={dialog} title={dialogTitle} onChange={handleStateChange} handleMenuListState={props.handleMenuListState} />
      <img src={process.env.PUBLIC_URL + '/assets/images/variants_display_ref_img.png'} alt="variants" className='variants-image' />
    </>
  )
}

export default Variants