import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm'

@Entity('DEPARTMENT')
export class Department {
    @PrimaryGeneratedColumn({ type: 'int' })
    id!: number

    @Column({ type: 'varchar', length: 15, unique: true, nullable: false })
    name!: string
}