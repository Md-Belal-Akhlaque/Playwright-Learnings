
import testdata from "../testData.json" assert {type: "json"};

class loginpage{

    constructor(page){
        this.page = page;
        this.username = "#email1"
        this.password = "//input[@placeholder='Enter Password']"
        this.loginbutton = ".submit-btn"
    }

    async loginToApp(username,password){

        await this.page.fill(this.username,username);
        await this.page.fill(this.password,password);
        await this.page.click(this.loginbutton);
    }
}


export default loginpage;