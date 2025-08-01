import React, { useState, useEffect, useRef } from "react";
import Loading from "../../../utils/Loading";
import IconButton from '@mui/material/IconButton';
import Search from '@mui/icons-material/SearchOutlined';
import Grid from '@mui/material/Grid';
import List from '@mui/material/List';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ListItemIcon from '@mui/material/ListItemIcon';
import Checkbox from '@mui/material/Checkbox';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import DialogDocTypeConfig from "./DialogDocTypeConfig/DialogDocTypeConfig";
import { FcInfo } from "react-icons/fc";
import './DocTypeConfig.css';
import { safeJson } from "../../../utils/util";
import { useSnackbar } from 'notistack';
import { useSiteUrl } from "../../../context/GetSiteUrlContext";


function not(a, b) {
  return a.filter((value) => b.indexOf(value) === -1);
}

function intersection(a, b) {
  return a.filter((value) => b.indexOf(value) !== -1);
}

function union(a, b) {
  return [...a, ...not(b, a)];
}

export default function DocTypeConfig(props) {

  const { enqueueSnackbar } = useSnackbar();

  const [checked, setChecked] = useState([]);
  const [left, setLeft] = useState([]);
  const [right, setRight] = useState([]);

  const [dialog, setDialog] = useState(false);

  const leftChecked = intersection(checked, left);
  const rightChecked = intersection(checked, right);

  const [componentLoading, setComponentLoading] = useState(true);

  const [loading, setLoading] = useState(false);

  const [totalIndexCount, setTotalIndexCount] = useState(0);

  // used to update Product Attribute
  const includedSelectedDocType = useRef([]);

  const searchValIncluded = useRef("");
  const searchValExcluded = useRef("");

  const selectedArray = useRef([]);
  const unselectedArray = useRef([]);
  const siteUrl = useSiteUrl();
  const API_URL = siteUrl.apiUrl;

  useEffect(() => {
    fetch(API_URL + 'get_cpanel_config')
      .then(response => response.json())
      .then(data => {
        console.log('Sucessfully fetched Selected Doc type', data.doc_type);
        // setSelectedDocType(data.doc_type);
        getTotalDocType(data.doc_type);
      })
      .catch(error => {
        console.error('Error while fetching doc type', error);
      });
  }, []);

  function getTotalDocType(selectedDocType) {
    fetch(API_URL + 'get_index_status')
      .then(response => response.text())
      .then(jsonStr => JSON.parse(safeJson(jsonStr)))
      .then(data => {
        console.debug("Successfully fetched Index Status", data);
        console.log("selectedDocType", selectedDocType);
        selectedArray.current = selectedDocType.map(key => `${key} (${data.indexable_data[key]})`);
        unselectedArray.current = Object.entries(data.indexable_data).filter(([key]) => !selectedDocType.includes(key)).map(([key, value]) => `${key} (${value})`);
        setRight(selectedArray.current);
        setLeft(unselectedArray.current);
        totalSelectedIndexCount(selectedArray.current);
        setComponentLoading(false);
      })
      .catch(error => {
        console.error('Error while fetching index status', error);
      });
  }

  const handleStateChange = (newState) => {
    setDialog(newState);
  };

  function handleSelectedSearch() {
    console.log("searchValIncluded", searchValIncluded)
    if (searchValIncluded.current === "") {
      setRight(selectedArray.current);
      return;
    }
    const filterBySearchIncluded = searchArray(selectedArray.current, searchValIncluded.current);
    console.log('filterBySearchIncluded', filterBySearchIncluded)
    setRight(filterBySearchIncluded);
  }

  function handleAvailableSearch() {
    console.log("searchValExcluded", searchValExcluded, unselectedArray, searchValExcluded.current)
    if (searchValExcluded.current === "") {
      setLeft(unselectedArray.current);
      return;
    }
    const filterBySearchExcluded = searchArray(unselectedArray.current, searchValExcluded.current);
    console.log('searchValExcluded filterBySearchExcluded', filterBySearchExcluded);
    setLeft(filterBySearchExcluded);
  }

  function searchArray(array, searchTerm) {
    // Convert the search term to lowercase for case-insensitive search
    const searchTermLower = searchTerm.toLowerCase();
    // Use the filter method to find matching items in the array
    const results = array.filter(item => {
      // Convert the current item to lowercase for case-insensitive search
      const itemLower = item.toLowerCase();
      // Check if the item contains the search term
      return itemLower.includes(searchTermLower);
    });
    return results;
  }

  function totalSelectedIndexCount(arr) {
    let total = 0;

    for (const item of arr) {
      // Use regular expression to extract the number from the string
      const match = item.match(/\((\d+)\)/);

      if (match) {
        const number = parseInt(match[1], 10);
        total += number;
      }
    }
    setTotalIndexCount(total);
  }

  const handleToggle = (value) => () => {
    const currentIndex = checked.indexOf(value);
    const newChecked = [...checked];

    if (currentIndex === -1) {
      newChecked.push(value);
    } else {
      newChecked.splice(currentIndex, 1);
    }

    setChecked(newChecked);
  };

  const numberOfChecked = (items) => intersection(checked, items).length;

  const handleToggleAll = (items) => () => {
    if (numberOfChecked(items) === items.length) {
      setChecked(not(checked, items));
    } else {
      setChecked(union(checked, items));
    }
  };

  const handleCheckedRight = () => {
    includedSelectedDocType.current = selectedArray.current.concat(leftChecked);
    // Call updateDocTypeInCP and updateDocTypeInDb concurrently
    updateDocType()
      .then(() => {
        // After both promises are resolved, update the state
        setRight(selectedArray.current.concat(leftChecked));
        setLeft(not(unselectedArray.current, leftChecked));
        setChecked(not(checked, leftChecked));
        unselectedArray.current = not(unselectedArray.current, leftChecked);
        selectedArray.current = includedSelectedDocType.current;
        totalSelectedIndexCount(selectedArray.current);
      });
  };

  const handleCheckedLeft = () => {
    if (rightChecked.length === selectedArray.current.length) {
      enqueueSnackbar('Please include atleast one Doc Type', { variant: 'error' });
      return;
    }
    includedSelectedDocType.current = not(selectedArray.current, rightChecked);
    // Call updateDocTypeInCP and updateDocTypeInDb concurrently
    updateDocType()
      .then(() => {
        // After both promises are resolved, update the state
        setLeft(unselectedArray.current.concat(rightChecked));
        setRight(includedSelectedDocType.current);
        setChecked(not(checked, rightChecked));
        unselectedArray.current = unselectedArray.current.concat(rightChecked);
        selectedArray.current = includedSelectedDocType.current;
        totalSelectedIndexCount(selectedArray.current);
      });
  };

  function updateDocType() {
    setLoading(true);
    console.log("includedSelectedDocType", includedSelectedDocType.current);
    const data = includedSelectedDocType.current.map(item => {
      const match = item.match(/^(.*?)\s+\(\d+\)$/);
      return match ? match[1] : item;
    });
    console.log("updateDocTypeInCP and WP db as well data", data);

    // Return a promise from fetch
    return fetch(API_URL + 'expertrec_update_doctype_CP', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(data)
    })
      .then(response => response.json())
      .then(data => {
        console.log('Successfully updated doc type in CP', data);
        enqueueSnackbar('Successfully updated Doc Type', { variant: 'success' });
        setDialog(true);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error while updating doc type in CP', error);
      });
  }

  const customList = (title, items, handleSearch, searchVal, className) => (
    <Card>
      <CardHeader
        sx={{ px: 2, py: 1 }}
        avatar={
          <Checkbox
            id={`${className}_doc_selectAll_checkbox`}
            onClick={handleToggleAll(items)}
            checked={numberOfChecked(items) === items.length && items.length !== 0}
            indeterminate={
              numberOfChecked(items) !== items.length && numberOfChecked(items) !== 0
            }
            disabled={items.length === 0}
            inputProps={{
              'aria-label': 'all items selected',
            }}
          />
        }
        title={title}
        subheader={`${numberOfChecked(items)}/${items.length} selected`}
      />
      <div className="field_search">
        <TextField
          fullWidth
          id={`${className}_doc_search`}
          placeholder="Search"
          InputProps={{
            startAdornment: (
              <IconButton>
                <Search />
              </IconButton>
            ),
          }}
          onChange={e => {
            searchVal.current = e.target.value;
            handleSearch();
          }}
        />
      </div>
      <List
        sx={{
          width: 300,
          height: 230,
          bgcolor: 'background.paper',
          overflow: 'auto',
        }}
        dense
        component="div"
        role="list"
      >
        {items.map((value) => {
          const labelId = `transfer-list-all-item-${value}-label`;

          return (
            <ListItem
              key={value}
              role="listitem"
              button
              onClick={handleToggle(value)}
            >
              <ListItemIcon>
                <Checkbox
                  checked={checked.indexOf(value) !== -1}
                  tabIndex={-1}
                  disableRipple
                  inputProps={{
                    'aria-labelledby': labelId,
                  }}
                />
              </ListItemIcon>
              <ListItemText id={labelId} primary={value} />
            </ListItem>
          );
        })}
      </List>
    </Card>
  );

  if (componentLoading) {
    return (
      <div className="show-loading-center">
        <Loading />
      </div>
    );
  }

  return (
    <>
      <div className="field-header">
        <div className="search_preview_icon">
          <FcInfo />
        </div>
        <div className="doc-type-text">
          Select Post Types to include in the indexing process. By default, some of the selected post Types will not be shown in the search results.
          If you wish to include them in the search results, please contact the support team at <a href='mailto:support@expertrec.com'>support@expertrec.com</a>
        </div>
      </div>
      <Grid className="transfer-list-container-resposive" container spacing={5} justifyContent="center" alignItems="center">
        <Grid className="transfer-list-resposive" item>{customList('Available Post Types', left, handleAvailableSearch, searchValExcluded, 'available')}</Grid>
        <Grid item>
          <Grid container direction="column" alignItems="center">
            {loading ?
              <div className="doc-type-loading-wrapper" >
                <div className="doc-type-loading">
                  <Loading />
                </div>
              </div>
              :
              <>
                <Button
                  sx={{ my: 0.5 }}
                  variant="contained" size="large" color="warning"
                  onClick={handleCheckedRight}
                  disabled={leftChecked.length === 0}
                  aria-label="move selected right"
                  id="move-right-button"
                >
                  &gt;
                </Button>
                <Button
                  sx={{ my: 0.5 }}
                  variant="contained" size="large" color="warning"
                  onClick={handleCheckedLeft}
                  disabled={rightChecked.length === 0}
                  aria-label="move selected left"
                  id="move-left-button"
                >
                  &lt;
                </Button>
              </>
            }
          </Grid>
        </Grid>
        <Grid className="transfer-list-resposive" item>{customList('Selected Post Types', right, handleSelectedSearch, searchValIncluded, 'selected')}</Grid>
        < DialogDocTypeConfig handleClickOpen={dialog} title="Doc Types Updated" onChange={handleStateChange} handleMenuListState={props.handleMenuListState} />
      </Grid>
      <div className="show-total-index-count">
        <div id="total-index-count-text">
          Total Indexed Count: {totalIndexCount}
        </div>
      </div>
    </>
  );
}
