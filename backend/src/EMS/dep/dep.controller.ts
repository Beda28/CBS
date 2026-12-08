import { Controller, Delete, Get, Param, ParseIntPipe, Patch, Post } from '@nestjs/common';
import { DepService } from './dep.service.js';

@Controller('ems/dep')
export class DepController {
  constructor(private readonly depService: DepService) {}

  @Get()
  getList() {
  }

  @Get(':id')
  getDepInfo(@Param('id', ParseIntPipe) id: number) {
  }

  @Post()
  addDep() {
  }

  @Patch()
  updateDep() {
  }

  @Delete(':id')
  deleteDep(@Param('id', ParseIntPipe) id: number) {
  }
}
