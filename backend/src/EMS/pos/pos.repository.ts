import { Injectable }       from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Repository }  from 'typeorm';
import { Position }         from '../../db/entitiies/position.entity.js';

@Injectable()
export class PosRepository {
  constructor(
    @InjectRepository(Position)
    private readonly positions: Repository<Position>,
  ) {}

  async find(id?: number) {
    return await this.positions.find({ 
      where: id !== undefined ? { id } : {},
      order: { id: "ASC" }
     })
  }

  async add(name: string, dep_id: number, level: number) {
    const result = await this.positions.insert({ name: name, dep_id: dep_id, level: level })
    return result.identifiers[0]
  }

  async update(id: number, name?: string, dep_id?: number, level?:number) {
    const result = await this.positions.update({ id }, { name, dep_id, level })
    return { affected: result.affected }
  }

  async delete(id: number) {
    const result = await this.positions.delete({ id })
    return { affected: result.affected }
  }
}
