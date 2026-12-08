import { Module }        from '@nestjs/common';
import { EmsController } from './ems.controller.js';
import { EmsService }    from './ems.service.js';

import { TypeOrmModule } from '@nestjs/typeorm';
import { EmsRepository } from './ems.repository.js';

import { Employee }   from '../db/entitiies/employee.entity.js';
import { Department } from '../db/entitiies/department.entity.js';
import { Position }   from '../db/entitiies/position.entity.js';

@Module({
  imports    : [ TypeOrmModule.forFeature([Employee, Department, Position]) ],
  controllers: [ EmsController ],
  providers  : [ EmsService, EmsRepository ],
})
export class EmsModule {}
