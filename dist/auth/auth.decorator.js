"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Public = exports.IS_PUBLIC_KEY = void 0;
var common_1 = require("@nestjs/common");
exports.IS_PUBLIC_KEY = "isPublic";
var Public = function (isPublic) {
    if (isPublic === void 0) { isPublic = false; }
    return (0, common_1.SetMetadata)(exports.IS_PUBLIC_KEY, isPublic);
};
exports.Public = Public;
//# sourceMappingURL=auth.decorator.js.map