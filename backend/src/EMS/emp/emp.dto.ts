import { IsInt, IsString, Length, Matches, ValidateIf } from 'class-validator';

export class CreateEmpDto {
  @IsString()
  @Length(1, 10)
  @Matches(/\S/u, { message: '직원명은 공백만 입력할 수 없습니다.' })
  name!: string;

  @IsInt()
  dep_id!: number;

  @IsInt()
  pos_id!: number;

  @IsInt()
  salary!: number;
}

export class UpdateEmpDto {
  @ValidateIf((_object, value) => value !== undefined)
  @IsString()
  @Length(1, 10)
  @Matches(/\S/u, { message: '직원명은 공백만 입력할 수 없습니다.' })
  name?: string;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  dep_id?: number;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  pos_id?: number;

  @ValidateIf((_object, value) => value !== undefined)
  @IsInt()
  salary?: number;
}
