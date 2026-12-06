import { Controller, Get } from '@nestjs/common';
import { EmsService } from './ems.service.js';

@Controller()
export class EmsController {
  constructor(private readonly emsService: EmsService) {}

  @Get()
  getTest(): string {
    return this.emsService.getTest();
  }
}
