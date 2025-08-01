# WP Fastest Site Search - Source Code

This repository contains the source code for the minified JavaScript files used in the WP Fastest Site Search WordPress plugin.

## Overview

The WordPress plugin includes minified JavaScript files for production use. This repository provides the original source code and build configuration to comply with WordPress.org guidelines for human-readable code.

## Structure

```
plugin_fe/
├── src/                    # React application source code
├── public/                 # Static assets (images, etc.)
├── package.json           # Dependencies and build scripts
├── config-overrides.js    # Build configuration overrides
└── .babelrc              # Babel configuration
```

## Build Process

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation
```bash
cd plugin_fe
npm install
```

### Development
```bash
npm start
```
This starts the development server with hot reloading.

### Building for Production
```bash
npm run build
```
This creates minified files in the `build/` directory.

### Integration with WordPress Plugin
The built files are copied to `plugin_be/assets/js/` for integration with the WordPress plugin.

## Source Code Details

### React Application (`src/`)
- **Components**: React components for the plugin dashboard
- **Context**: React context for state management
- **Utils**: Utility functions and API configuration
- **CSS**: Styling files for components

### Build Configuration
- **package.json**: Defines dependencies and build scripts
- **config-overrides.js**: Customizes the build process for WordPress integration
- **.babelrc**: Babel configuration for JavaScript transpilation

### Static Assets (`public/`)
- **Images**: Plugin icons and UI images
- **Manifest**: Web app manifest for PWA features

## Minified Files

The following minified files are generated from this source code:

- `plugin_be/assets/js/main.js` - Main React application
- `plugin_be/assets/js/deactivate.js` - Deactivation form (readable JavaScript)
- `plugin_be/assets/js/post-api.js` - API utilities (readable JavaScript)

## Development Guidelines

1. **Code Style**: Follow React best practices and maintain consistent formatting
2. **Testing**: Test changes in both development and production builds
3. **WordPress Integration**: Ensure all API calls work with WordPress AJAX and REST endpoints
4. **Performance**: Optimize bundle size and loading performance

## Contributing

When contributing to the source code:

1. Make changes in the `src/` directory
2. Test the development build
3. Create a production build
4. Copy the built files to the WordPress plugin
5. Test the plugin functionality

## License

This source code is part of the WP Fastest Site Search WordPress plugin and follows the same licensing terms. 