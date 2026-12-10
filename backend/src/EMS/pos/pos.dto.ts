import { validateEach } from '@nestjs/common/utils/validate-each.util.js';
import { IsInt, IsString, Length, Matches, ValidateIf } from 'class-validator';

export class CreatePosDto {
  @IsString()
  @Length(1, 15)
  @Matches(/\S/u, { message: "직급명에는 공백을 입력할 수 없습니다." })
  name!: string;

  @IsInt()
  dep_id!: number;

  @IsInt()
  level!: number;
}

export class UpdatePosDto {
  @ValidateIf((_object, value) => value !== undefined)
  @IsString()
  @Length(1, 15)
  @Matches(/\S/u, { message: "직급명에는 공백을 입력할 수 없습니다." })
  name?: string;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  dep_id?: number;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  level?: number;
}
