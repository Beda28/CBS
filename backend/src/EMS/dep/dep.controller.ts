import { Controller, Delete, Get, Param, Body, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { DepService } from './dep.service.js';
import { DepNameDto } from './dep.dto.js';

@Controller('ems/dep')
export class DepController {
  constructor(private readonly depService: DepService) {}

  @Get()
  getList() {
    return this.depService.find()
  }

  @Get(':id')
  getDepInfo(@Param('id', ParseIntPipe) id: number) {
    return this.depService.find(id)
  }

  @Post()
  addDep(@Body() dto: DepNameDto) {
    return this.depService.add(dto.name)
  }

  @Patch(':id')
  updateDep(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: DepNameDto
  ) {
    return this.depService.update(id, dto.name)
  }

  @Delete(':id')
  deleteDep(@Param('id', ParseIntPipe) id: number) {
    return this.depService.delete(id)
  }
}
