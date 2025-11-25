import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateStudentDto } from './dto/create-student.dto';
import { UpdateStudentDto } from './dto/update-student.dto';
import { Student } from './entities/student.entity';

@Injectable()
export class StudentService {
  private students: Student[] = [];

  create(createStudentDto: CreateStudentDto) {
    const newStudent: Student = {
      id: crypto.randomUUID(),
      ...createStudentDto,
    };

    this.students.push(newStudent);

    return newStudent;
  }

  findAll() {
    return this.students;
  }

  findOne(id: string) {
    const student = this.students.find((item) => item.id === id);
    if (!student) {
      throw new NotFoundException(`Student with id ${id} not found`);
    }

    return student;
  }

  update(id: string, updateStudentDto: UpdateStudentDto) {
    const index = this.students.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Student with id ${id} not found`);
    }

    this.students[index] = {
      ...this.students[index],
      ...updateStudentDto,
    };

    return this.students[index];
  }

  remove(id: string) {
    const index = this.students.findIndex((item) => item.id === id);
    if (index === -1) {
      throw new NotFoundException(`Student with id ${id} not found`);
    }

    const [removed] = this.students.splice(index, 1);
    return removed;
  }
}
