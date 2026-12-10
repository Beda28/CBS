import { BadRequestException, ConflictException, Injectable, NotFoundException }    from '@nestjs/common';
import { PosRepository } from './pos.repository.js';
import { QueryFailedError } from 'typeorm';

@Injectable()
export class PosService {
  constructor(private readonly posRepository: PosRepository) {}

  find(id?: number) {
    return this.posRepository.find(id)
  }

  async add(name: string, dep_id: number, level: number) {
    try {
      return await this.posRepository.add(name, dep_id, level)
    } catch (e) {
      if (
        e instanceof QueryFailedError &&
        e.driverError.code === 'ER_NO_REFERENCED_ROW_2'
      ) { throw new ConflictException("부서가 존재하지 않습니다.") }

      throw e
    }
  }

  async update(id: number, name?: string, dep_id?: number, level?: number) {
    if (name === undefined && dep_id === undefined && level === undefined) throw new BadRequestException('수정할 값을 하나 이상 입력해주세요.')

    try {
      const res = await this.posRepository.update(id, name, dep_id, level)
      if (res.affected === 0) throw new NotFoundException("직급이 존재하지 않습니다.")
      return res
    } catch (e) {
      if (
        e instanceof QueryFailedError &&
        e.driverError.code === 'ER_NO_REFERENCED_ROW_2'
      ) { throw new ConflictException("부서가 존재하지 않습니다.") }

      throw e
    }  
  }

  async delete(id: number) {
    try {
      const res = await this.posRepository.delete(id)
      if (res.affected === 0) throw new NotFoundException("직급이 존재하지 않습니다.")
      return res
    } catch (e) {
      if (
        e instanceof QueryFailedError &&
        e.driverError.code === 'ER_ROW_IS_REFERENCED_2'
      ) { throw new ConflictException("해당 직급을 사용하는 직원이 있습니다.") }

      throw e
    }
  }
}
