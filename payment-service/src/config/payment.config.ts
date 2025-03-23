import { Dialect } from "sequelize";

export const databaseConfig = {
    development:{
        username: 'admin',
        password: 'Pass123',
        database: 'ticketsBooking',
        host: 'localhost',
        port: 5432,
        dialect: 'postgres' as Dialect,
        logging: console.log
    }
}
