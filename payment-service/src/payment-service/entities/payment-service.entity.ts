import { Column, DataType, Model, Table } from "sequelize-typescript";

@Table({tableName: 'payments'})
export class PaymentService extends Model {
    @Column({
        primaryKey: true,
        type: DataType.UUID,
        allowNull: false,
        defaultValue: DataType.UUIDV4
    })
    _id: string;

    
    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    bookingId: string;

    
    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    userId: string;

    
    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    amount: number;

    
    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    status: 'initiated' | 'completed' | 'failed';

    
    @Column({
        type: DataType.STRING,
        allowNull: false
    })
    paymentMethod: 'credit_card' | 'upi' | 'net_banking';

    
    @Column({
        type: DataType.STRING,
        allowNull: true
    })
    createdDate: Date;
}
