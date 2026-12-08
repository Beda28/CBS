import { Injectable }       from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Repository }  from 'typeorm';
import { Position }         from '../../db/entitiies/position.entity.js';

@Injectable()
export class PosRepository {
  constructor(
    @InjectRepository(Position)
    private readonly positions: Repository<Position>,
  ) {}
}
