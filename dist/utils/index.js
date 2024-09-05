"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handlePageing = exports.formatFileSize = void 0;
var formatFileSize = function (size) {
    size = Number(size);
    if (isNaN(size) || size === 0)
        return "0 Bytes";
    var k = 1024;
    var sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB", "EB", "ZB", "YB"];
    var i = Math.floor(Math.log(size) / Math.log(k));
    var formattedSize = parseFloat((size / Math.pow(k, i)).toFixed(2));
    return "".concat(formattedSize, " ").concat(sizes[i]);
};
exports.formatFileSize = formatFileSize;
var handlePageing = function (_a) {
    var pageNum = _a.pageNum, pageSize = _a.pageSize;
    var options = {};
    if (pageNum && pageNum > 0 && pageSize && pageSize > 0) {
        options["skip"] = (pageNum - 1) * pageSize;
        options["take"] = +pageSize;
    }
    return options;
};
exports.handlePageing = handlePageing;
//# sourceMappingURL=index.js.map