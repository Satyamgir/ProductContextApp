export interface Model{
    Model_Id :number
    Model_Name:string
    Model_Description:string
    Active:boolean
}
interface CarModelApiResponse {
  productmasterlist: Model[];
}