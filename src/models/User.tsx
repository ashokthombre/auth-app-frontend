export default interface User{
    id:String,
    name?:String,
    email:String,
    enabled:boolean,
    image?:String,
    updatedAt:String,
    createdAt:String,
    provider:String
}