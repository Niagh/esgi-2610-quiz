import { DataSource } from "typeorm";

export const AppDataSource = new DataSource({
  type: "postgres",
  host: process.env.DB_HOST || "localhost",
  port: 5432,
  username: "quiz",
  password: process.env.DB_PASSWORD || "quiz_local",
  database: "quiz",
  synchronize: true,
  logging: true,
  entities: ["src/entities/**/*.{ts,js}"],
});