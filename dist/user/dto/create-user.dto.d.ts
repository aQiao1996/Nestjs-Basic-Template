export declare class ValidateCommonDto {
    username: string;
}
export declare const IsPassword: (params: {
    text: string;
    min?: number;
    max?: number;
}) => (classObj: any, propertyName: string) => void;
export declare class CreateUserDto extends ValidateCommonDto {
    password: string;
}
