import { IsInt, IsNotEmpty, IsString, Max, Min } from 'class-validator';

export class CreateStudentDto {
    @IsString()
    @IsNotEmpty()
    fullName: string;

    @IsString()
    @IsNotEmpty()
    rollno: string;

    @IsInt()
    @Min(0)
    @Max(100)
    mark: number;
}
