// exports.LoginPage = class LoginPage {

//     constructor(page) {
//         this.page = page;
//         this.username_textbox = page.getByRole('textbox', { name: 'Username' });
//         this.password_textbox = page.getByRole('textbox', { name: 'Password' });
//         this.login_button = page.getByRole('button', { name: ' Login' });
//     }
//     async gotoLoginPage() {
//         await this.page.goto('https://the-internet.herokuapp.com/login');
//     }

//     async login(username, password) {
//         await this.username_textbox.fill(username);
//         await this.password_textbox.fill(password);
//         await this.login_button.click();
//     }

// }



export class LoginPage {

  constructor(page) {
    this.page = page;

    this.username = page.locator('[data-test="username"]');
    this.password = page.locator('[data-test="password"]');
    this.loginBtn = page.locator('[data-test="login-button"]');
  }

  async gotLoginPage() {
    await this.page.goto('https://www.saucedemo.com/');
  }

  async login(user, pass) {
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.loginBtn.click();
  }

}