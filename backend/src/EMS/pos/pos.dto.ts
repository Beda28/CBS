import { validateEach } from '@nestjs/common/utils/validate-each.util.js';
import { IsInt, IsString, Length, Matches, Max, Min, ValidateIf } from 'class-validator';

export class CreatePosDto {
  @IsString()
  @Length(1, 15)
  @Matches(/\S/u, { message: "직급명에는 공백을 입력할 수 없습니다." })
  name!: string;

  @IsInt()
  @Min(-2147483647)
  @Max(2147483647)
  dep_id!: number;

  @IsInt()
  @Min(-2147483647)
  @Max(2147483647)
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
  @Min(-2147483647)
  @Max(2147483647)
  dep_id?: number;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  @Min(-2147483647)
  @Max(2147483647)
  level?: number;
}
