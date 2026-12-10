import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { DepRepository }    from './dep.repository.js';
import { QueryFailedError } from 'typeorm';

@Injectable()
export class DepService {
  constructor(private readonly depRepository: DepRepository) {}

  find(id?: number) {
    return this.depRepository.find(id)
  }

  async add(name: string) {
    try { return await this.depRepository.add(name) } 
    catch (e) {
      if (
        e instanceof QueryFailedError &&
        e.driverError.code === 'ER_DUP_ENTRY'
      ) { throw new ConflictException("이미 존재하는 부서명입니다.") }

      throw e
    }
  }

  async update(id: number, name: string) {
    try{
      const res = await this.depRepository.update(id, name)
      if (res.affected === 0) throw new NotFoundException("부서를 찾을 수 없습니다.")
      return res
    } catch (e) {
      if (
        e instanceof QueryFailedError &&
        e.driverError.code === 'ER_DUP_ENTRY'
      ) { throw new ConflictException("이미 존재하는 부서명입니다.") }

      throw e
    }
  }

  async delete(id: number) {
    try {
      const res = await this.depRepository.delete(id)
      if (res.affected === 0) throw new NotFoundException("부서를 찾을 수 없습니다.")

      return res
    } catch (e) {
      if (
        e instanceof QueryFailedError &&
        e.driverError.code === 'ER_ROW_IS_REFERENCED_2'
      ) { throw new ConflictException("해당 부서를 사용하는 직원 또는 직급이 있습니다.") }

      throw e
    }
  }
}
