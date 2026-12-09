import { Injectable }    from '@nestjs/common';
import { DepRepository } from './dep.repository.js';

@Injectable()
export class DepService {
  constructor(private readonly depRepository: DepRepository) {}

  find(id?: number) {
    return this.depRepository.find(id)
  }

  add(name: string) {
    return this.depRepository.add(name)
  }

  update(id: number, name: string) {
    return this.depRepository.update(id, name)
  }

  delete(id: number) {
    return this.depRepository.delete(id)
  }
}
