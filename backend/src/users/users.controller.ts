import { Body, Controller, Post, Get, Param, Put, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { UserDto } from './dto/user.dto';
import { User } from './schema/user.schema';



@Controller('users')
export class UsersController {
  constructor(private readonly UsersService: UsersService) {}

  @Post('/create')
  async create(@Body() userDto: UserDto): Promise<User> {
    return this.UsersService.createUser(userDto);
  }
  // GET /users
  @Get('all')
  findAll() {
    return this.UsersService.findAll();
  }

  // GET /users/:id
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.UsersService.findOne(id);
  }

  // PUT /users/:id
  @Put(':id')
  update(@Param('id') id: string, @Body() updateUserDto: Partial<UserDto>) {
    return this.UsersService.update(id, updateUserDto);
  }

  // DELETE /users/:id
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.UsersService.delete(id);
  }

}
