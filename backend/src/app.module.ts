import { Module } from '@nestjs/common';
import { EmsModule } from './EMS/ems.module.js';

@Module({
  imports: [EmsModule],
})
export class AppModule {}
