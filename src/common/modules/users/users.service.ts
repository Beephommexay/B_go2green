import { Body, Injectable, NotFoundException } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { User } from 'src/common/infrastructure/database/schemas/user.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class UsersService {
  constructor(
    @InjectModel(User.name)
    private readonly usermodel: Model<User>
  ) {}
 
 
  create(createUserDto: CreateUserDto) {
    const user = this.usermodel.create(createUserDto);
    return user;
  }



  findAll() {
    const users = this.usermodel.find({});
    return users;
  }

  async findone(id: string) {
    const user = await this.usermodel.findOne({ _id: id });
    console.log(id);
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }

  update(id: string, updateUserDto: UpdateUserDto) {
    const user = this.usermodel.updateOne({ _id: id }, updateUserDto);
    console.log(user);
    return user;
  }


  remove(id: string) {
    const user = this.usermodel.deleteOne({ _id: id });
    if (!user) {
      throw new NotFoundException('User not found');
    }
    return user;
  }
}
