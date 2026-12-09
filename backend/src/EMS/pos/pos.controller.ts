import { Controller, Delete, Get, Param, Body, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { PosService } from './pos.service.js';
import { CreatePosDto, UpdatePosDto } from './pos.dto.js';

@Controller('ems/pos')
export class PosController {
  constructor(private readonly posService: PosService) {}

  @Get()
  getList() {
    return this.posService.find()
  }

  @Get(':id')
  getPosInfo(@Param('id', ParseIntPipe) id: number) {
    return this.posService.find(id)
  }

  @Post()
  addPos(@Body() dto: CreatePosDto) {
    return this.posService.add(dto.name, dto.dep_id, dto.level)
  }

  @Patch(':id')
  updatePos(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdatePosDto
  ) {
    return this.posService.update(id, dto.name, dto.dep_id, dto.level)
  }

  @Delete(':id')
  deletePos(@Param('id', ParseIntPipe) id: number) {
    return this.posService.delete(id)
  }
}
