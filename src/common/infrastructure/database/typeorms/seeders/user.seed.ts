import { NestFactory } from '@nestjs/core';
import { getModelToken } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { AppModule } from 'src/app.module';
import { User } from '../../schemas/user.schema';
import { UsersService } from 'src/common/modules/users/users.service';

async function bootstrap() {
  const app = await NestFactory.createApplicationContext(AppModule);
  
  const userModel = app.get<Model<User>>(getModelToken(User.name));
  const usersService = app.get(UsersService);

  // ลบข้อมูลเก่า (ถ้าต้องการ)
  await userModel.deleteMany({});

  // เพิ่มข้อมูลใหม่
  await userModel.insertMany([
    { name: 'Admin', email: 'admin@example.com', password: '123456789' },
    { name: 'User', email: 'user@example.com', password: '123456' },
  ]);

  console.log('Seeder completed!');
  await app.close();
}

bootstrap();
