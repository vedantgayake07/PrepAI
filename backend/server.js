require("dotenv").config();

const connectDb = require("./src/config/db");
require("./src/config/redis")

const app = require("./src/app");

async function connect() {
  await connectDb();

  app.listen(3000, () => {
    console.log("server is running on port 3000");
  });
}

connect()



