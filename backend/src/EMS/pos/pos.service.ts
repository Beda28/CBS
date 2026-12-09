import { BadRequestException, Injectable }    from '@nestjs/common';
import { PosRepository } from './pos.repository.js';

@Injectable()
export class PosService {
  constructor(private readonly posRepository: PosRepository) {}

  find(id?: number) {
    return this.posRepository.find(id)
  }

  add(name: string, dep_id: number, level: number) {
    return this.posRepository.add(name, dep_id, level)
  }

  update(id: number, name?: string, dep_id?: number, level?: number) {
    if (name === undefined && dep_id === undefined && level === undefined) throw new BadRequestException('수정할 값을 하나 이상 입력해주세요.')
    return this.posRepository.update(id, name, dep_id, level)
  }

  delete(id: number) {
    return this.posRepository.delete(id)
  }
}
