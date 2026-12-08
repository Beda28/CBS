import { Injectable }    from '@nestjs/common';
import { EmpRepository } from './emp.repository.js';

@Injectable()
export class EmpService {
  constructor(private readonly empRepository: EmpRepository) {}
}
