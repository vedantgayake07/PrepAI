const Redis = require("ioredis")

const redis = new Redis(process.env.REDIS_URI)

redis.on("connect" , ()=>
{
    console.log("connected to Redis")
})

redis.on("error" ,(err)=>
{
    console.log(err)
})

module.exports = redis