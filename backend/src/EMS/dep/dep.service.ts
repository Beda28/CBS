import { Injectable }    from '@nestjs/common';
import { DepRepository } from './dep.repository.js';

@Injectable()
export class DepService {
  constructor(private readonly depRepository: DepRepository) {}
}
