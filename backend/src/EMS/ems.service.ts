import { Injectable } from '@nestjs/common';
import { EmsRepository } from './ems.repository.js';

@Injectable()
export class EmsService {
  constructor(private readonly emsRepository: EmsRepository) {}

  getTest(): string {
    return '테스트 성공';
  }

  getList() {
    return this.emsRepository.findAll()
  }

  addEmp() {
    this.emsRepository.addDep()
    this.emsRepository.addPos()
    return this.emsRepository.addEmp()
  }
}
