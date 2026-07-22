const config = {
    PORT: process.env.PORT || 5000,
    LOG_LEVEL: process.env.LOG_LEVEL || "debug",
    PING_INTERVAL: Number(process.env.PING_INTERVAL) || 30000,
    HEARTBEAT_INTERVAL: Number(process.env.HEARTBEAT_INTERVAL) || 30000,
    UPDATE_INTERVAL: Number(process.env.UPDATE_INTERVAL) || 1000,
    Max_CONNECTION: Number(process.env.MAX_CONNECTION)|| 1000
}

module.exports = config;