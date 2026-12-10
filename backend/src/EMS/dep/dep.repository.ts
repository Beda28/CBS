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
    const result = await this.departments.insert({ name: name })
    return result.identifiers[0]
  }

  async update(id: number, name: string) {
    const result = await this.departments.update({ id }, { name })
    return { affected: result.affected }
  }

  async delete(id: number) {
    const result = await this.departments.delete({ id })
    return { affected: result.affected }
  }
}
