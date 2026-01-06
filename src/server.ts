import app from "./app";
import { config } from "./config/env";


const PORT = config.port;


app.listen(PORT, (e) => {
  console.log(`Hurung di Port ${PORT}`);
}); 