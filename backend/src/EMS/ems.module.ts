import { Module } from '@nestjs/common';
import { EmsController } from './ems.controller.js';
import { EmsService } from './ems.service.js';

@Module({
  controllers: [EmsController],
  providers: [EmsService],
})
export class EmsModule {}
