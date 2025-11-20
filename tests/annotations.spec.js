import{test} from "@playwright/test"
test("",async({page})=>{
    console.log("test 1");
    
})
test.fail("a",async({page})=>{
    
   page.goto("dgfhj5678")
    
})
test("aaa",async({page,browserName})=>{
    test.fail(browserName==="firefox")
    
     
 })
test("aa",async({page})=>{
    console.log("test 3");
    
})
test.fixme("aaaa",async({page})=>{
    console.log("test 3");
    
})