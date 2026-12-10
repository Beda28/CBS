import { Injectable }       from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Repository }  from 'typeorm';
import { Employee }         from '../../db/entitiies/employee.entity.js';

@Injectable()
export class EmpRepository {
  constructor(
    @InjectRepository(Employee)
    private readonly employees: Repository<Employee>,
  ) {}

  async find(id?: number) {
    return await this.employees.find({ 
      where: id !== undefined ? { id } : {},
      order: { id: "ASC" }
     })
  }

  async add(name: string, dep_id: number, pos_id: number, salary: number, date: string) {
    const res = await this.employees.insert({ name: name, dep_id: dep_id, pos_id: pos_id, salary: salary, join_d: date })
    return res.identifiers[0]
  }

  async update(id: number, name?: string, dep_id?: number, pos_id?: number, salary?: number) {
    const res = await this.employees.update({ id }, { name, dep_id, pos_id, salary })
    return { affected: res.affected }
  }

  async delete(id: number) {
    const res = await this.employees.delete({ id })
    return { affected: res.affected }
  }
}
