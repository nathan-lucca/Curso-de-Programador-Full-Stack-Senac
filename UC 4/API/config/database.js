import { Sequelize } from "sequelize";

export const sequelize = new Sequelize(
  process.env.DB_NAME || "cardapio",
  process.env.DB_USER || "root",
  process.env.DB_PASSWORD || "admin1234",
  {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 3306,
    dialect: "mysql",
    dialectOptions: {
      decimalNumbers: true,
      // o TiDB exige conexão segura (TLS)
      ssl:
        process.env.DB_SSL === "true"
          ? { minVersion: "TLSv1.2", rejectUnauthorized: true }
          : undefined,
    },
  },
);
