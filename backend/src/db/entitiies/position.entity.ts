import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm'

@Entity('POSITION')
export class Position {
    @PrimaryGeneratedColumn({ type: 'int' })
    id!: number

    @Column({ type: 'int', nullable: false })
    dep_id!: number

    @Column({ type: 'varchar', length: 15, nullable: false })
    name!: string

    @Column({ type: 'int', nullable: false })
    level!: number
}