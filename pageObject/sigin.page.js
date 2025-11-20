class signin{
    constructor(page){
        this.emailTF=page.locator("#txtusername")
        this.pwdTF=page.locator("#txtpassword")
        this.loginButton=page.getByRole("button",{name:"Login"})
    }
}
export default signin