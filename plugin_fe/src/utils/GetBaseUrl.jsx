const urlObject = window.location;

// Split the pathname into segments
const pathSegments = urlObject.pathname.split('/');

// Remove the last two segments
pathSegments.splice(-2);

// Reconstruct the URL
const baseUrl = urlObject.origin + pathSegments.join('/');

export default baseUrl