import dotenv from 'dotenv';
import { server } from './server.js';
import { log } from 'node:console';

dotenv.config();

const PORT = process.env.PORT || 4000;

server.listen(PORT, () => {
  log(`Server is running on port ${PORT}`);
});
