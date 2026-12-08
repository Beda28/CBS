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
}
