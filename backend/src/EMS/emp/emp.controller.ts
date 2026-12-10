import { Controller, Delete, Get, Param, Body, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { EmpService } from './emp.service.js';
import { CreateEmpDto, UpdateEmpDto } from './emp.dto.js';

@Controller('ems/emp')
export class EmpController {
  constructor(private readonly empService: EmpService) {}

  @Get()
  getList() {
    return this.empService.find()
  }

  @Get(':id')
  getEmpInfo(@Param('id', ParseIntPipe) id: number) {
    return this.empService.find(id)
  }

  @Post()
  addEmp(@Body() dto: CreateEmpDto) {
    return this.empService.add(dto.name, dto.dep_id, dto.pos_id, dto.salary)
  }

  @Patch(':id')
  updateEmp(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateEmpDto
  ) {
    return this.empService.update(id, dto.name, dto.dep_id, dto.pos_id, dto.salary)
  }

  @Delete(':id')
  deleteEmp(@Param('id', ParseIntPipe) id: number) {
    return this.empService.delete(id)
  }
}
