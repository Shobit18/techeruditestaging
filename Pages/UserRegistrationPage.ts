import { Locator, Page} from '@playwright/test';
import { BasePage } from '../utils/basePage';

export class UserRegistrationPage extends BasePage {
  readonly userName: Locator;
  readonly email: Locator;
  readonly password: Locator;
  readonly phone: Locator;
  readonly dob: Locator;
  readonly gender: Locator;
  readonly signature: Locator;
  readonly submitBtn: Locator;

  constructor(page: Page) {
    super(page);
    this.userName = page.locator('#name-input');
    this.email = page.locator('#email-input');
    this.password = page.locator('input[name="password"]');
    this.phone = page.locator('input[name="phone"]');
    this.dob = page.locator('input[name="dob"]');
    this.gender = page.locator('#gender-select');
    this.signature = page.locator('#signature-canvas');
    this.submitBtn = page.getByRole('button', { name: 'Submit' });
  }

  async navigateToRegisterPage() {
    await this.goto('https://techeruditestaging.com/qa-practical/');
  }

  async signUpNewUser(data: {
    userName: string;
    email: string;
    password: string;
    phone: string;
    dob: string;
    gender: string;
    
  }) {
    await this.userName.fill(data.userName);
    await this.email.fill(data.email);
    await this.password.fill(data.password);
    await this.phone.fill(data.phone);
    await this.dob.fill(data.dob);
    await this.gender.selectOption({ label: data.gender });
    await this.signature.click({ position: { x: 50, y: 20 } });
    await this.submitBtn.click();
  }

  async verifySubmissionFailed() {
    await this.expectText('text=Submission failed', 'Submission failed');
  }
}