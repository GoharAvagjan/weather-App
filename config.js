import Redis from "ioredis";

const redis = new Redis({
    host: "127.0.0.1",
    port: 6379,
});

redis.on("connect", () => {
    console.log("Connected to Redis");
});
console.log("Redis connection status:", redis.status);
redis.on("error", (err) => {
    console.error("Redis error:", err);
});

export default redis;
