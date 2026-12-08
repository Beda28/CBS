import { Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { EmpService } from './emp.service.js';

@Controller('ems/emp')
export class EmpController {
  constructor(private readonly empService: EmpService) {}

  @Get()
  getList() {
  }

  @Get(':id')
  getEmpInfo(@Param('id', ParseIntPipe) id: number) {
  }

  @Post()
  addEmp() {
  }

  @Patch()
  updateEmp() {
  }

  @Delete(':id')
  deleteEmp(@Param('id', ParseIntPipe) id: number) {
  }
}
