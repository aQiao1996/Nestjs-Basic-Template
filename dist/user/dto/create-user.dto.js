"use strict";
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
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
exports.CreateUserDto = exports.IsPassword = exports.ValidateCommonDto = void 0;
var swagger_1 = require("@nestjs/swagger");
var class_validator_1 = require("class-validator");
var ValidateCommonDto = (function () {
    function ValidateCommonDto() {
    }
    __decorate([
        (0, swagger_1.ApiProperty)({ title: "用户昵称", required: true }),
        (0, class_validator_1.IsNotEmpty)({ message: "用户名不能为空" }),
        (0, class_validator_1.IsString)(),
        (0, class_validator_1.Length)(3, 16, { message: "用户名的长度最小为3,最大为16" }),
        __metadata("design:type", String)
    ], ValidateCommonDto.prototype, "username", void 0);
    return ValidateCommonDto;
}());
exports.ValidateCommonDto = ValidateCommonDto;
var IsPassword = function (params) {
    var text = params.text, _a = params.min, min = _a === void 0 ? 6 : _a, _b = params.max, max = _b === void 0 ? 16 : _b;
    return function (classObj, propertyName) {
        (0, class_validator_1.IsNotEmpty)({ message: "".concat(text, "\u4E0D\u80FD\u4E3A\u7A7A") })(classObj, propertyName);
        (0, class_validator_1.IsString)()(classObj, propertyName);
        (0, class_validator_1.Length)(min, max, { message: "".concat(text, "\u7684\u957F\u5EA6\u6700\u5C0F\u4E3A").concat(min, ",\u6700\u5927\u4E3A").concat(max) })(classObj, propertyName);
    };
};
exports.IsPassword = IsPassword;
var CreateUserDto = (function (_super) {
    __extends(CreateUserDto, _super);
    function CreateUserDto() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    __decorate([
        (0, swagger_1.ApiProperty)({ title: "用户密码", required: true }),
        (0, exports.IsPassword)({ text: "密码" }),
        __metadata("design:type", String)
    ], CreateUserDto.prototype, "password", void 0);
    return CreateUserDto;
}(ValidateCommonDto));
exports.CreateUserDto = CreateUserDto;
//# sourceMappingURL=create-user.dto.js.map