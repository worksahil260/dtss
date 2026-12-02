const express = require('express'); 

const { ServerConfig , Logger } = require('./config');
const apiRoutes = require('./routes/index.js');
const errorHandler = require('./utils/error-handler.js');
const mongoSanitize = require("express-mongo-sanitize");
const morgan = require("morgan")
const helmet = require("helmet")
const dns = require("dns")
const compression = require("compression")
const cors = require("cors")
// const xss = require("xss-clean");
const { Limiter } = require('./validations');
const { notFound } = require('./middlewares');
const cookieParser = require('cookie-parser');
const { ConnectDataBase, DisconnectDataBase } = require('./db/index.js');


dns.setServers(["8.8.8.8", "1.1.1.1"])
require("dotenv").config()
const app = express();

// behind cloudflare and apache, so req.ip must come from X-Forwarded-For —
// otherwise every enquiry records the proxy's address instead of the visitor's,
// and the rate limiter throttles all traffic as if it were one client
app.set("trust proxy", 1);





// ----------------- MIDDELWARES -----------------//
app.use(express.json())
// the refresh token lives in an httpOnly cookie; without this req.cookies is
// undefined and /auth/refresh can never read it
app.use(cookieParser())
app.use(helmet())
app.use(mongoSanitize());
// app.use(
//     cors({
//         origin: process.env.CLIENT_URL,
//         credentials: true,
//     })
// );

app.use(
    cors({
        origin: process.env.CLIENT_URL,
        credentials: true,
        methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
        allowedHeaders: ["Content-Type", "Authorization"]
    })
);
app.use(express.urlencoded({extended  : true})) 
// app.use(xss()) // 
app.use(compression()) // Typically reduces response size by 60–80%.
// ----------------- MIDDELWARES -----------------//


// ----------------- Morgan for Api log endPoint -----------------//
app.use(morgan(function (tokens, req, res) {
    return [
        tokens.method(req, res),
        tokens.url(req, res),
        tokens.status(req, res),
        tokens.res(req, res, 'content-length'), '-',
        tokens['response-time'](req, res), 'ms'
    ].join(' ')
}))

// ----------------- Morgan for Api log endPoint -----------------// 



// ----------------- ALL ROUTES -----------------//
app.use(ServerConfig.API_PREFIX , Limiter.apiLimiter  , apiRoutes)
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "DTSS Backend is running!",
    status: "OK"
  });
});
// ----------------- ALL ROUTES -----------------//



// ----------------- UNKNOWN ROUTES -----------------//
// anything that fell past the routers is a 404 in our JSON shape, not express's
// default HTML page
app.use(notFound)
// ----------------- UNKNOWN ROUTES -----------------//


// ----------------- GLOBAL ERROR HANDLER -----------------//
// must be registered after the routes so thrown errors reach it
app.use(errorHandler)
// ----------------- GLOBAL ERROR HANDLER -----------------//


// ----------------- SERVER RUNNING -----------------//
// connect to the database BEFORE accepting traffic: a server that is listening
// without a database just answers 500s, which is worse than not starting
const startServer = async () => {
    await ConnectDataBase();

    const server = app.listen(ServerConfig.PORT, () => {
        console.log(`✅ Server listening on PORT : ${ServerConfig.PORT}`);
        Logger.info(`Server started on port ${ServerConfig.PORT}`);
    });

    // stop accepting new requests, let in-flight ones finish, then close the pool
    const shutdown = async (signal) => {
        console.log(`\n${signal} received, shutting down...`);
        server.close(async () => {
            await DisconnectDataBase();
            process.exit(0);
        });
    };

    process.on("SIGTERM", () => shutdown("SIGTERM"));
    process.on("SIGINT", () => shutdown("SIGINT"));
};

startServer();
// ----------------- SERVER RUNNING -----------------//

