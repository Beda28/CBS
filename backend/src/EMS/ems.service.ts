import { Injectable } from '@nestjs/common';

@Injectable()
export class EmsService {
  getTest(): string {
    return '테스트 성공';
  }
}
