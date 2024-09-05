import { UserService } from "./user.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
    login(createUserDto: CreateUserDto): Promise<any>;
    create(createUserDto: CreateUserDto): Promise<any>;
    updata(updateUserDto: UpdateUserDto): Promise<string>;
}
