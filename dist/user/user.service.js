"use strict";
var __assign = (this && this.__assign) || function () {
    __assign = Object.assign || function(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p))
                t[p] = s[p];
        }
        return t;
    };
    return __assign.apply(this, arguments);
};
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
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
var common_1 = require("@nestjs/common");
var typeorm_1 = require("@nestjs/typeorm");
var typeorm_2 = require("typeorm");
var user_entity_1 = require("./entities/user.entity");
var bcrypt = require("bcrypt");
var jwt_1 = require("@nestjs/jwt");
var UserService = (function () {
    function UserService(user, jwtService) {
        this.user = user;
        this.jwtService = jwtService;
    }
    UserService.prototype.login = function (createUserDto) {
        return __awaiter(this, void 0, void 0, function () {
            var user, isMatch, token;
            return __generator(this, function (_a) {
                switch (_a.label) {
                    case 0: return [4, this.user.findOne({
                            select: ["username", "id", "password", "avatar"],
                            where: { username: createUserDto.username },
                        })];
                    case 1:
                        user = _a.sent();
                        if (!user)
                            return [2, "账号不存在"];
                        return [4, bcrypt.compare(createUserDto.password, user.password)];
                    case 2:
                        isMatch = _a.sent();
                        if (!isMatch)
                            throw new common_1.HttpException("密码不正确", common_1.HttpStatus.BAD_REQUEST);
                        return [4, this.jwtService.signAsync(createUserDto)];
                    case 3:
                        token = _a.sent();
                        delete user.password;
                        return [2, __assign(__assign({}, user), { token: token })];
                }
            });
        });
    };
    UserService.prototype.register = function (createUserDto) {
        return __awaiter(this, void 0, void 0, function () {
            var user, newPwd, _a, _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0: return [4, this.user.findOne({ where: { username: createUserDto.username } })];
                    case 1:
                        user = _d.sent();
                        if (user)
                            throw new common_1.HttpException("用户名重复", common_1.HttpStatus.BAD_REQUEST);
                        _b = (_a = bcrypt).hash;
                        _c = [createUserDto.password];
                        return [4, bcrypt.genSalt()];
                    case 2: return [4, _b.apply(_a, _c.concat([_d.sent()]))];
                    case 3:
                        newPwd = _d.sent();
                        return [4, this.user.save({ username: createUserDto.username, password: newPwd })];
                    case 4:
                        _d.sent();
                        return [2, null];
                }
            });
        });
    };
    UserService.prototype.updata = function (updateUserDto) {
        return __awaiter(this, void 0, void 0, function () {
            var id, newPassword, oldPassword, user, isMatch, newPwd, _a, _b, _c;
            return __generator(this, function (_d) {
                switch (_d.label) {
                    case 0:
                        id = updateUserDto.id, newPassword = updateUserDto.newPassword, oldPassword = updateUserDto.oldPassword;
                        return [4, this.user.findOne({
                                select: ["username", "id", "password"],
                                where: { id: id },
                            })];
                    case 1:
                        user = _d.sent();
                        if (!user)
                            return [2, "账号不存在"];
                        return [4, bcrypt.compare(oldPassword, user.password)];
                    case 2:
                        isMatch = _d.sent();
                        if (!isMatch)
                            throw new common_1.HttpException("密码不正确", common_1.HttpStatus.BAD_REQUEST);
                        if (newPassword === oldPassword)
                            throw new common_1.HttpException("新旧密码不能一致", common_1.HttpStatus.BAD_REQUEST);
                        _b = (_a = bcrypt).hash;
                        _c = [newPassword];
                        return [4, bcrypt.genSalt()];
                    case 3: return [4, _b.apply(_a, _c.concat([_d.sent()]))];
                    case 4:
                        newPwd = _d.sent();
                        return [2, null];
                }
            });
        });
    };
    var _a, _b;
    UserService = __decorate([
        (0, common_1.Injectable)(),
        __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
        __metadata("design:paramtypes", [typeof (_a = typeof typeorm_2.Repository !== "undefined" && typeorm_2.Repository) === "function" ? _a : Object, typeof (_b = typeof jwt_1.JwtService !== "undefined" && jwt_1.JwtService) === "function" ? _b : Object])
    ], UserService);
    return UserService;
}());
exports.UserService = UserService;
//# sourceMappingURL=user.service.js.map