import { Module }         from '@nestjs/common';
import { EmsModule }      from './ems/ems.module.js';
import { DatabaseModule } from './db/db.module.js';

@Module({
  imports: [EmsModule, DatabaseModule],
})
export class AppModule {}
