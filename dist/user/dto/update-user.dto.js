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
Object.defineProperty(exports, "__esModule", { value: true });
exports.UpdateUserDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var create_user_dto_1 = require("./create-user.dto");
var class_validator_1 = require("class-validator");
var UpdateUserDto = (function () {
    function UpdateUserDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)({ title: "用户id", required: true }),
        (0, class_validator_1.IsNotEmpty)({ message: "缺少用户id" }),
        __metadata("design:type", Number)
    ], UpdateUserDto.prototype, "id", void 0);
    __decorate([
        (0, swagger_1.ApiProperty)({ title: "旧密码", required: true }),
        (0, create_user_dto_1.IsPassword)({ text: "旧密码" }),
        __metadata("design:type", String)
    ], UpdateUserDto.prototype, "oldPassword", void 0);
    __decorate([
        (0, swagger_1.ApiProperty)({ title: "新密码", required: true }),
        (0, create_user_dto_1.IsPassword)({ text: "新密码" }),
        __metadata("design:type", String)
    ], UpdateUserDto.prototype, "newPassword", void 0);
    return UpdateUserDto;
}());
exports.UpdateUserDto = UpdateUserDto;
//# sourceMappingURL=update-user.dto.js.map