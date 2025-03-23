import { Table, Column, Model, DataType } from "sequelize-typescript";

@Table({tableName: 'bookings'})
export class BookingService extends Model{
    @Column({
        type: DataType.UUID,
        allowNull: false,
        primaryKey: true,
        defaultValue: DataType.UUIDV4
    })
    _id: string;

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    userId: string;

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    showdetailsId: string;

    @Column({
        type: DataType.ARRAY(DataType.STRING),
        allowNull: false
    })
    seats: string[];

    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    status: string;

    @Column({
        type: DataType.STRING,
        allowNull: true
    })
    paymentId: string;

    @Column({
        type: DataType.DATE,
        allowNull: true
    })
    createdDate: Date;
}
