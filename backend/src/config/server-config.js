const dotenv = require('dotenv');

dotenv.config();

module.exports = {
    PORT: process.env.PORT,

    // Where the API is mounted. Read in TWO places that must agree:
    //   1. src/index.js   -> app.use(API_PREFIX, apiRoutes)
    //   2. src/utils/jwt  -> the refresh cookie's `path`
    //
    // If they disagree the browser will not send the refresh cookie back to
    // /auth/refresh, and every session silently dies after the access token
    // expires. Keeping it in one place is what stops that.
    API_PREFIX: process.env.API_PREFIX || '/api',
};
