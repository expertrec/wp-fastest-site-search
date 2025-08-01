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


export default function MetaKey(props) {

    const [checked, setChecked] = useState([]);
    const [left, setLeft] = useState([]);
    const [right, setRight] = useState([]);

    const leftChecked = intersection(checked, left);
    const rightChecked = intersection(checked, right);

    const [dialog, setDialog] = useState(false);

    // has all the data.
    const [metaKey, setMetaKey] = useState([]);
    // used to update MetaKey
    const includedMetaKey = useRef([]);

    const [loading, setLoading] = useState(true);



    const searchValIncluded = useRef("");
    const searchValExcluded = useRef("");
    const siteUrl = useSiteUrl();
    const API_URL = siteUrl.apiUrl;

    useEffect(() => {
        console.debug("About to fetching Meta keys")
        fetch(API_URL + 'expertrec_get_metakeys_to_index')
            .then(response => response.json())
            .then(data => {
                console.debug("Successfully fetched Meta keys", data);
                console.debug("Length of Meta keys", data.length);
                setMetaKey(data);
                includedMetaKey.current = data.filter(item => item.selected).map(item => item.name);
                setRight(data.filter(item => item.selected).map(item => item.name));
                setLeft(data.filter(item => !item.selected).map(item => item.name));
                setLoading(false);
            })
            .catch(error => console.error('Error while fetching Meta keys', error));
    }, []);

    const handleStateChange = (newState) => {
        setDialog(newState);
    };

    function handleChoosenSearch() {
        console.log("searchValIncluded", searchValIncluded)
        if (searchValIncluded.current === "") {
            setRight(metaKey.filter(item => item.selected).map(item => item.name));
            return;
        }
        const filterBySearchIncluded = searchFields(metaKey, true, searchValIncluded.current, 'name');
        console.log('filterBySearchIncluded', filterBySearchIncluded)
        setRight(filterBySearchIncluded);
    }

    function handleChoiceSearch() {
        console.log("searchValExcluded", searchValExcluded)
        if (searchValExcluded.current === "") {
            setLeft(metaKey.filter(item => !item.selected).map(item => item.name));
            return;
        }
        const filterBySearchExcluded = searchFields(metaKey, false, searchValExcluded.current, 'name');
        console.log('filterBySearchExcluded', filterBySearchExcluded)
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
        includedMetaKey.current = right.concat(checked);
        setRight(right.concat(leftChecked));
        setLeft(not(left, leftChecked));
        setChecked(not(checked, leftChecked));
        updateProdcutAttribute();
    };

    const handleCheckedLeft = () => {
        includedMetaKey.current = not(right, checked);
        setLeft(left.concat(rightChecked));
        setRight(not(right, rightChecked));
        setChecked(not(checked, rightChecked));
        updateProdcutAttribute();
    };

    function updateProdcutAttribute() {
        console.debug("About to updating Meta Keys", includedMetaKey.current)
        fetch(API_URL + 'expertrec_update_metakeys_to_index', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(includedMetaKey.current)
        })
            .then(response => response.json())
            .then(data => {
                console.debug('Sucessfully updated Meta Keys', data);
                setMetaKey(data);
                setRight(data.filter(item => item.selected).map(item => item.name));
                setLeft(data.filter(item => !item.selected).map(item => item.name));
                setDialog(true);
            }
            )
            .catch(error => {
                console.error('Error while updating Meta Keys', error);
            }
            );
    }

    const customList = (title, items, handleSearch, searchVal, id) => (
        <Card>
            <CardHeader
                sx={{ px: 2, py: 1 }}
                avatar={
                    <Checkbox
                        id={`${id}_meta_selectAll_checkbox`}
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
                    id={`${id}_meta_search`}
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
                            <ListItemText id={labelId} className="field-list-text" primary={value} />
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
            {(metaKey.length === 0) ?
                <h2>No MetaData Found</h2>
                :
                <>
                    <div className="field-header">
                        <div className="search_preview_icon">
                            <FcInfo />
                        </div>
                        <div className="field-text-Meta">
                            Improve your search experience and filters by selecting Metadata for indexing.
                            They'll become searchable fields, making it easier to find products efficiently.
                        </div>
                    </div>
                    <Grid className="transfer-list-container-resposive" container spacing={5} justifyContent="center" alignItems="center">
                        <Grid className="transfer-list-resposive" item>{customList('Available Metadata', left, handleChoiceSearch, searchValExcluded, 'available')}</Grid>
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
                        <Grid className="transfer-list-resposive" item>{customList('Selected Metadata', right, handleChoosenSearch, searchValIncluded, 'selected')}</Grid>
                        <DialogField handleClickOpen={dialog} title="Metadata Updated" onChange={handleStateChange} handleMenuListState={props.handleMenuListState} />
                    </Grid>
                </>}
        </>
    );
}
