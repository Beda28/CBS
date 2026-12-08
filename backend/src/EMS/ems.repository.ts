import { Injectable }       from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Repository }  from 'typeorm';
import { Employee }         from '../db/entitiies/employee.entity.js';
import { Department } from '../db/entitiies/department.entity.js';
import { Position } from '../db/entitiies/position.entity.js';

@Injectable()
export class EmsRepository {
  constructor(
    @InjectRepository(Employee)
    private readonly employees: Repository<Employee>,

    @InjectRepository(Department)
    private readonly department: Repository<Department>,

    @InjectRepository(Position)
    private readonly position: Repository<Position>
  ) {}

  findAll(): Promise<Employee[]> {
    return this.employees.find({
      order: { id: 'ASC' },
    });
  }

  async addDep() {
    await this.department.insert({ name: "test" })
  }

  async addPos() {
    await this.position.insert({ dep_id: 1, name: "차장", level: 10 })
  }

  async addEmp() {
    const result = await this.employees.insert({ name: 'tester', dep_id: 1, pos_id: 1, salary: 3000000, join_d: '2026-12-08'})
    return result.identifiers[0]
  }
}