import { Module }        from '@nestjs/common';
import { EmpController } from './emp/emp.controller.js';
import { EmpService }    from './emp/emp.service.js';
import { EmpRepository } from './emp/emp.repository.js';
import { DepController } from './dep/dep.controller.js';
import { DepService }    from './dep/dep.service.js';
import { DepRepository } from './dep/dep.repository.js';
import { PosController } from './pos/pos.controller.js';
import { PosService }    from './pos/pos.service.js';
import { PosRepository } from './pos/pos.repository.js';

import { TypeOrmModule } from '@nestjs/typeorm';

import { Employee }   from '../db/entitiies/employee.entity.js';
import { Department } from '../db/entitiies/department.entity.js';
import { Position }   from '../db/entitiies/position.entity.js';

@Module({
  imports    : [ TypeOrmModule.forFeature([Employee, Department, Position]) ],
  controllers: [ EmpController, DepController, PosController ],
  providers  : [ EmpService, EmpRepository, DepService, DepRepository, PosService, PosRepository ],
})
export class EmsModule {}
