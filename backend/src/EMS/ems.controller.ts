import { Controller, Get } from '@nestjs/common';
import { EmsService } from './ems.service.js';

@Controller()
export class EmsController {
  constructor(private readonly emsService: EmsService) {}

  @Get()
  getTest(): string {
    return this.emsService.getTest();
  }

  @Get('ems')
  getList() {
    return this.emsService.getList();
  }

  @Get('add')
  addEmp() {
    return this.emsService.addEmp()
  }
}
