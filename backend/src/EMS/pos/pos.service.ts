import { Injectable }    from '@nestjs/common';
import { PosRepository } from './pos.repository.js';

@Injectable()
export class PosService {
  constructor(private readonly posRepository: PosRepository) {}
}
