import { Injectable }       from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Repository }  from 'typeorm';
import { Department }       from '../../db/entitiies/department.entity.js';

@Injectable()
export class DepRepository {
  constructor(
    @InjectRepository(Department)
    private readonly departments: Repository<Department>,
  ) {}

  async find(id?: number): Promise<Department[]> {
    return await this.departments.find({ 
      where: id !== undefined ? { id } : {},
      order: { id: "ASC" }
     })
  }
  
  async add(name: string) {
    return await this.departments.insert({ name: name })
  }

  async update(id: number, name: string) {
    return await this.departments.update({ id }, { name })
  }

  async delete(id: number) {
    return await this.departments.delete({ id })
  }
}
