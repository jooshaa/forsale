import { Column, DataType, Model, Table } from "sequelize-typescript"

interface ICarsCreationAttr {
    user_id: number | undefined
    last_state: string

}

@Table({ tableName: "car" })
export class Cars extends Model<Cars, ICarsCreationAttr> {

    @Column({
        type: DataType.INTEGER,
        autoIncrement: true,
        primaryKey: true
    })
    declare id: number

    @Column({
        type: DataType.INTEGER,
        primaryKey: true
    })
    declare user_id: number


    @Column({
        type: DataType.STRING(50),
    })
    declare model: string

    @Column({
        type: DataType.STRING,
    })
    declare color: string

    @Column({
        type: DataType.STRING(50),
    })
    declare plate: string

    @Column({
        type: DataType.STRING,
    })
    declare address: string

    @Column({
        type: DataType.STRING(30),
    })
    declare location: string

    @Column({
        type: DataType.STRING(50),
    })
    declare last_state: string
}