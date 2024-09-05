import { UserService } from "./user.service";
import { CreateUserDto } from "./dto/create-user.dto";
import { UpdateUserDto } from "./dto/update-user.dto";
export declare class UserController {
    private readonly userService;
    constructor(userService: UserService);
    login(createUserDto: CreateUserDto): Promise<"账号不存在" | {
        token: string;
        id: number;
        username: string;
        password: string;
        avatar?: string;
        createDate: Date;
    }>;
    create(createUserDto: CreateUserDto): Promise<any>;
    updata(updateUserDto: UpdateUserDto): Promise<string>;
}
