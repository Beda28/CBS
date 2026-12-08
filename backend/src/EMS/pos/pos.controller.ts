import { Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { PosService } from './pos.service.js';

@Controller('ems/pos')
export class PosController {
  constructor(private readonly posService: PosService) {}

  @Get()
  getList() {
  }

  @Get(':id')
  getPosInfo(@Param('id', ParseIntPipe) id: number) {
  }

  @Post()
  addPos() {
  }

  @Patch()
  updatePos() {
  }

  @Delete(':id')
  deletePos(@Param('id', ParseIntPipe) id: number) {
  }
}
