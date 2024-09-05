import { Repository } from "typeorm";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
import { User } from "./entities/user.entity";
import { JwtService } from "@nestjs/jwt";
export declare class UserService {
    private readonly user;
    private readonly jwtService;
    constructor(user: Repository<User>, jwtService: JwtService);
    login(createUserDto: CreateUserDto): Promise<any>;
    register(createUserDto: CreateUserDto): Promise<any>;
    updata(updateUserDto: UpdateUserDto): Promise<string>;
}
