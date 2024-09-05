"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
var common_1 = require("@nestjs/common");
var swagger_1 = require("@nestjs/swagger");
var user_service_1 = require("./user.service");
var create_user_dto_1 = require("./dto/create-user.dto");
var update_user_dto_1 = require("./dto/update-user.dto");
var auth_decorator_1 = require("../auth/auth.decorator");
var UserController = (function () {
    function UserController(userService) {
        this.userService = userService;
    }
    UserController.prototype.login = function (createUserDto) {
        return this.userService.login(createUserDto);
    };
    UserController.prototype.create = function (createUserDto) {
        return this.userService.register(createUserDto);
    };
    UserController.prototype.updata = function (updateUserDto) {
        return this.userService.updata(updateUserDto);
    };
    __decorate([
        (0, common_1.Post)("/login"),
        (0, auth_decorator_1.Public)(true),
        (0, swagger_1.ApiOperation)({ summary: "登录", description: "登录" }),
        (0, swagger_1.ApiResponse)({ status: 200, description: "用户信息" }),
        (0, swagger_1.ApiBody)({ type: create_user_dto_1.CreateUserDto }),
        __param(0, (0, common_1.Body)()),
        __metadata("design:type", Function),
        __metadata("design:paramtypes", [create_user_dto_1.CreateUserDto]),
        __metadata("design:returntype", void 0)
    ], UserController.prototype, "login", null);
    __decorate([
        (0, common_1.Post)("/register"),
        (0, auth_decorator_1.Public)(true),
        (0, swagger_1.ApiOperation)({ summary: "注册", description: "注册" }),
        (0, swagger_1.ApiResponse)({ status: 200, description: "success" }),
        (0, swagger_1.ApiBody)({ type: create_user_dto_1.CreateUserDto }),
        __param(0, (0, common_1.Body)()),
        __metadata("design:type", Function),
        __metadata("design:paramtypes", [create_user_dto_1.CreateUserDto]),
        __metadata("design:returntype", void 0)
    ], UserController.prototype, "create", null);
    __decorate([
        (0, common_1.Patch)("/updata"),
        (0, swagger_1.ApiOperation)({ summary: "更新用户信息", description: "更新用户信息" }),
        (0, swagger_1.ApiResponse)({ status: 200, description: "success" }),
        (0, swagger_1.ApiBody)({ type: update_user_dto_1.UpdateUserDto }),
        (0, swagger_1.ApiBearerAuth)(),
        __param(0, (0, common_1.Body)()),
        __metadata("design:type", Function),
        __metadata("design:paramtypes", [update_user_dto_1.UpdateUserDto]),
        __metadata("design:returntype", void 0)
    ], UserController.prototype, "updata", null);
    UserController = __decorate([
        (0, common_1.Controller)("user"),
        (0, swagger_1.ApiTags)("用户相关"),
        __metadata("design:paramtypes", [user_service_1.UserService])
    ], UserController);
    return UserController;
}());
exports.UserController = UserController;
//# sourceMappingURL=user.controller.js.map