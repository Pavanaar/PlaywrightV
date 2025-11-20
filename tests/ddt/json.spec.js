import {test} from "@playwright/test"
import fs  from "fs" //1
let cred=fs.readFileSync('C:/Users/pavan/OneDrive/Desktop/pllaywright/testdata/logindata.json') //2
let cred2=fs.readFileSync("C:/Users/pavan/OneDrive/Desktop/pllaywright/testdata/parameterisation.json")
let cred3= fs.readFileSync("C:/Users/pavan/OneDrive/Desktop/pllaywright/testdata/dd.json")
let data =JSON.parse(cred)
let paradata=JSON.parse(cred2)
let mdata=JSON.parse(cred3)


test.describe("ads",async () => {
    let w
     mdata.forEach(e=>{ w=e.usn;
   })
    test("",async ({page}) => {
   console.log(data.url);
   console.log(paradata);
   console.log(w);
   
  
}) 
})
