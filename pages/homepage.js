class HomePage {

  constructor(page) {
    this.page = page;
    this.menu = page.locator("//img[@alt='menu']");
    this.signout = page.getByText("Sign out");
  }

  async logoutFromApp() {
    await this.menu.click();
    await this.signout.click();
  }
}

export default HomePage;