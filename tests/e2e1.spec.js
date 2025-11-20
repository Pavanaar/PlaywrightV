import {test} from "@playwright/test"
import landin from "../pageObject/landing.page.js"
import signup from "../pageObject/signup.page.js"
import signin from "../pageObject/sigin.page.js"
import home from "../pageObject/home.page.js"
import createTicket from "../pageObject/createTicket.page.js"
test("",async ({page}) => {
    page.on("dialog",async (dialog) => {
        console.log(await dialog.message());
        // setTimeout(() => {
        //       dialog.accept()
        // }, 2000);
        await dialog.accept()
       
    })
    let landingpage=new landin(page)
    let signuppage=new signup(page)
    let siginpage=new signin(page)
    let homepage=new home(page)
    let createTicketpage=new createTicket(page)
    //launch the url
    await page.goto("http://49.249.28.218:8081/TestServer/Build/Small_CRM/")
    await landingpage.sinupLink.click()
    //pass name for nameTF
    await signuppage.nameTF.fill("pp")
    //email TF
    await signuppage.emailTF.fill("a1bb12@gmail.com")
    //password TF
    await signuppage.passwordtf.fill("pp")
    //Rr-password TF
    await signuppage.repasswordTF.fill("pp")
    //contact no TF
    await signuppage.contactnoTF.fill("1234567890")
    //gender radio button
    await signuppage.maleRadio.click()
    //submit buttom
    await signuppage.SubmitButton.click()
    //alert -get the mess

    //e-mail TF
    await siginpage.emailTF.fill("a1bb12@gmail.com")
    //password tf
    await siginpage.pwdTF.fill("pp")
    //click on login
    await siginpage.loginButton.click()
    //create ticket -click
    await homepage.createticketLink.click()
    //add subject to sub TF
    await createTicketpage.subjectTF.fill("logo font")
    //select an option from task type dropdown
    // await createTicketpage.selectOption({value:"ot1"})
    await createTicketpage.TTDRopdown.selectOption({value:"ot1"})
    //priority dropdown
    // await createTicketpage.selectOption({value:"important"})
    await createTicketpage.pDropdown.selectOption({value:"important"})
    //des textf
    await createTicketpage.descriptiontextarea.fill("font and colour in the logo is not as per the req")
    //send button
    await createTicketpage.sendbutton.click()
    //alert --mess--accept

    //click on view ticket
    await homepage.viewTicketLink.click()
    //take ss
    await page.screenshot({path:"/screenshot/ticketss.png"})
})