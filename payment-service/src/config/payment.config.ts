import { Dialect } from 'sequelize';

export const databaseConfig = {
  development: {
    username: 'postgres',
    password: 'postgres',
    database: 'ticketsBooking',
    host: 'localhost',
    port: 5432,
    dialect: 'postgres' as Dialect,
    logging: console.log,
  },
};
