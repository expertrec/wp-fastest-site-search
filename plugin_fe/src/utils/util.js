export function safeJson(response) {
    const si = response.indexOf('{');
    if (si !== -1) {
        let junk = response.substring(0, si);
        console.log("junk response " + junk);
        response = response.substring(si);
    }
    return response;
}

export function searchFields(data, boolCondition, searchVal, keyName) {
    return data
        .filter(({ selected, [keyName]: name }) =>
            selected === boolCondition &&
            name?.toLowerCase().includes(searchVal.toLowerCase())
        )
        .map(({ [keyName]: name }) => name);
}


// used for change formate of number
// if number is greater than 1000 then it will convert to 1K
// if number is greater than 1000000 then it will convert to 1M
// if number is greater than 1000000000 then it will convert to 1B
// if number is greater than 1000000000000 then it will convert to 1T
// if number is less than 1000 then it will return same number
// with 2 decimal point precision 
// with max of 5 character length inlcuding decimal point(.) and suffix(K, M, B, T)
// example: 1000 => 1K, 2345 => 2.34K, 200000 => 200K, 20312 to 20.3k
// 123488 => 123K, 1234567 => 1.23M, 1234567890 => 1.23B, 1234567890123 => 1.23T
export function formatNumber(num, precision = 2) {
    
    // Define the map with suffixes and thresholds
    const map = [
        { suffix: 'T', threshold: 1e12 },
        { suffix: 'B', threshold: 1e9 },
        { suffix: 'M', threshold: 1e6 },
        { suffix: 'K', threshold: 1e3 },
        { suffix: '', threshold: 1 },
    ];

    // Find the first suffix and threshold where the absolute value of num is greater or equal to the threshold
    // otherwise return the number as is
    const found = map.find((x) => Math.abs(num) >= x.threshold);

    // Format the number using the threshold and suffix
    if (found) {
        // Divide the number by the threshold
        // Round the number to the given precision
        const formattedFloat = (num / found.threshold).toFixed(precision);

        // Convert the number to string and remove 0 after decimal point if last digits is 0
        const formattedString = parseFloat(formattedFloat).toString();

        // Get the max length of the number
        // limit the max length to 4 without suffix
        const numMaxLength = 4;

        // Get the final formatted number
        let finalFormatted = formattedString;

        // If the length of the formatted number is greater than or equal to the max length
        // then slice the number to the max length
        // otherwise return the formatted number as is
        if (formattedString.length >= numMaxLength) {
            finalFormatted = formattedString.slice(0, numMaxLength);
        }

        // remove the decimal point if ends with decimal point
        if(finalFormatted.endsWith('.')) {
            finalFormatted = finalFormatted.replace('.', '');
        }

        // return the formatted number with suffix
        return finalFormatted + found.suffix;
    }

    // return the number as is
    return num;
}