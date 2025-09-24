import { isNotEmpty } from "class-validator";

export class UserSignUp {

    @isNotEmpty({message : 'Name can not be Null'})
    name : String;
}