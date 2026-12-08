import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm'

@Entity('EMPLOYEE')
export class Employee {
    @PrimaryGeneratedColumn({ type: 'int' })
    id!: number

    @Column({ type: 'varchar', length: 10, nullable: false })
    name!: string

    @Column({ type: 'int', nullable: false })
    dep_id!: number

    @Column({ type: 'int', nullable: false })
    pos_id!: number

    @Column({ type: 'int', nullable: false })
    salary!: number

    @Column({ type: 'date', nullable: false })
    join_d!: string
}