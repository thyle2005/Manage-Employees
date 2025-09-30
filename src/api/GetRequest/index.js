import api from "../axios"

const GET_TEST = "/"
const GET_OK = "/data"
// arrow function


// class GetRequest {
//     GetData() {
        
//     }
// }
const GetData = () => {
 return new Promise((resolve, reject) => {
    api.get(GET_OK).then(() => resolve(({data}) => data)).catch()
 })
}

export {GetData}