import React, { useState, useEffect, useRef } from "react";
import Loading from "../../../../utils/Loading";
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
import DialogField from "../DialogField/DialogField";
import { searchFields } from "../../../../utils/util";
import { FcInfo } from "react-icons/fc";
import { useSiteUrl } from "../../../../context/GetSiteUrlContext";


function not(a, b) {
  return a.filter((value) => b.indexOf(value) === -1);
}

function intersection(a, b) {
  return a.filter((value) => b.indexOf(value) !== -1);
}

function union(a, b) {
  return [...a, ...not(b, a)];
}

export default function ProductAttribute(props) {

  // has all the data.
  const [productAttribute, setProductAttribute] = useState([]);

  const [checked, setChecked] = useState([]);
  const [left, setLeft] = useState([]);
  const [right, setRight] = useState([]);

  const [dialog, setDialog] = useState(false);

  const leftChecked = intersection(checked, left);
  const rightChecked = intersection(checked, right);

  const [loading, setLoading] = useState(true);

  // used to update Product Attribute
  const includedProductAttriData = useRef([]);

  const searchValIncluded = useRef("");
  const searchValExcluded = useRef("");
  const siteUrl = useSiteUrl();
  const API_URL = siteUrl.apiUrl;

  useEffect(() => {
    fetch(API_URL + 'expertrec_get_product_attribute_to_index')
      .then(response => response.json())
      .then(data => {
        console.debug("Successfully fetched Product Attribute", data)
        console.debug("length of Product Attribute", data.length)
        setProductAttribute(data);
        setRight(data.filter(item => item.selected).map(item => item.attribute_name));
        setLeft(data.filter(item => !item.selected).map(item => item.attribute_name));
        setLoading(false);
      })
      .catch(error => console.error(error));
  }, []);

  const handleStateChange = (newState) => {
    setDialog(newState);
  };

  function handleChoosenSearch() {
    console.log("searchValIncluded", searchValIncluded)
    if (searchValIncluded.current === "") {
      setRight(productAttribute.filter(item => item.selected).map(item => item.attribute_name));
      return;
    }
    const filterBySearchIncluded = searchFields(productAttribute, true, searchValIncluded.current, 'attribute_name');
    console.log('filterBySearchIncluded', filterBySearchIncluded)
    setRight(filterBySearchIncluded);
  }

  function handleChoiceSearch() {
    console.log("searchValExcluded", searchValExcluded)
    if (searchValExcluded.current === "") {
      setLeft(productAttribute.filter(item => !item.selected).map(item => item.attribute_name));
      return;
    }
    const filterBySearchExcluded = searchFields(productAttribute, false, searchValExcluded.current, 'attribute_name');
    console.log('filterBySearchExcluded', filterBySearchExcluded);
    setLeft(filterBySearchExcluded);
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
    includedProductAttriData.current = right.concat(checked);
    setRight(right.concat(leftChecked));
    setLeft(not(left, leftChecked));
    setChecked(not(checked, leftChecked));
    updateProdcutAttribute();
  };

  const handleCheckedLeft = () => {
    includedProductAttriData.current = not(right, checked);
    setLeft(left.concat(rightChecked));
    setRight(not(right, rightChecked));
    setChecked(not(checked, rightChecked));
    updateProdcutAttribute();
  };

  function updateProdcutAttribute() {
    console.log("includedProductAttriData", includedProductAttriData.current);
    fetch(API_URL + 'expertrec_update_attribute_index', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(includedProductAttriData.current)
    })
      .then(response => response.json())
      .then(data => {
        console.log('updated Product Attribute data', data);
        setProductAttribute(data);
        setRight(data.filter(item => item.selected).map(item => item.attribute_name));
        setLeft(data.filter(item => !item.selected).map(item => item.attribute_name));
        setDialog(true);
      }
      )
      .catch(error => {
        console.error('There was a problem with the fetch operation:', error);
      }
      );
  }

  const customList = (title, items, handleSearch, searchVal, id) => (
    <Card>
      <CardHeader
        sx={{ px: 2, py: 1 }}
        avatar={
          <Checkbox
            id={`${id}_product_selectAll_checkbox`}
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
          id={`${id}_product_search`}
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
              <ListItemText id={labelId} primary={value} className="field-list-text" />
            </ListItem>
          );
        })}
      </List>
    </Card>
  );

  if (loading) {
    return (
      <div className='show-loading-center' >
        <Loading />
      </div>
    );
  }

  return (
    <>
      {(productAttribute.length === 0) ?
        <h2>No Product Attributes Found</h2>
        :
        <>
          <div className="field-header">
            <div className="search_preview_icon">
              <FcInfo />
            </div>
            <div className="field-text-Product">
              Improve your search experience and filters by selecting Product Attributes for indexing.
              They'll become searchable fields, making it easier to find products efficiently.
            </div>
          </div>
          <Grid className="transfer-list-container-resposive" container spacing={5} justifyContent="center" alignItems="center">
            <Grid className="transfer-list-resposive" item>{customList('Available Attributes', left, handleChoiceSearch, searchValExcluded, 'available')}</Grid>
            <Grid item>
              <Grid container direction="column" alignItems="center">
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
              </Grid>
            </Grid>
            <Grid className="transfer-list-resposive" item>{customList('Selected Attributes', right, handleChoosenSearch, searchValIncluded, 'selected')}</Grid>
            < DialogField handleClickOpen={dialog} title="Product Attributes Updated" onChange={handleStateChange} handleMenuListState={props.handleMenuListState} />
          </Grid>
        </>}
    </>

  );
}
