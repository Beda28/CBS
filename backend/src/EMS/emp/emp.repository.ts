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
}
