import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { EmpRepository }    from './emp.repository.js';
import { QueryFailedError } from 'typeorm';

@Injectable()
export class EmpService {
  constructor(private readonly empRepository: EmpRepository) {}

  find(id?: number) {
    return this.empRepository.find(id)
  }

  async add(name: string, dep_id: number, pos_id: number, salary: number) {
    try {
      const date = new Intl.DateTimeFormat('en-CA', {
        timeZone: 'Asia/Seoul',
        year  : 'numeric',
        month : '2-digit',
        day   : '2-digit',
      }).format(new Date());
      return await this.empRepository.add(name, dep_id, pos_id, salary, date)
    } catch (e) {
      if (
        e instanceof QueryFailedError &&
        e.driverError.code === 'ER_NO_REFERENCED_ROW_2'
      ) { throw new ConflictException("부서 또는 직급이 존재하지 않습니다.") }

      throw e
    }
  }

  async update(id: number, name?: string, dep_id?: number, pos_id?: number, salary?: number) {
    if (name === undefined && dep_id === undefined && pos_id === undefined && salary === undefined) throw new BadRequestException("수정할 값을 하나 이상 입력해주세요.")
    
    try {
      const res = await this.empRepository.update(id, name, dep_id, pos_id, salary)
      if (res.affected === 0) throw new NotFoundException("직원이 존재하지 않습니다.")
      return res
    } catch (e) {
      if (
        e instanceof QueryFailedError &&
        e.driverError.code === 'ER_NO_REFERENCED_ROW_2'
      ) { throw new ConflictException("부서 또는 직급이 존재하지 않습니다.") }

      throw e
    }
  }

  async delete(id: number) {
    const res = await this.empRepository.delete(id)
    if (res.affected === 0) throw new NotFoundException("직원이 존재하지 않습니다.")
    return res
  }
}
