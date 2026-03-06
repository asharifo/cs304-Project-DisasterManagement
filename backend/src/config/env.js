import dotenv from "dotenv";

dotenv.config();

const env = {
  port: process.env.PORT || 3001,
  oracleUser: process.env.ORACLE_USER || "",
  oraclePassword: process.env.ORACLE_PASSWORD || "",
  oracleConnectString: process.env.ORACLE_CONNECT_STRING || ""
};

export default env;
