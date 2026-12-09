import { IsString, Length, Matches } from "class-validator";

export class DepNameDto {
    @IsString()
    @Length(1, 15)
    @Matches(/\S/u, { message: "부서명에는 공백을 입력할 수 없습니다." })
    name!: string;
}