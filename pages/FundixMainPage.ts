import { TextConstants } from '../utils/TextConstants';
import { BasePage } from './BasePage';

export class FundixMainPage extends BasePage {
  readonly logoLocator: string = '#hero > div.framer-1vkxbpj > div.framer-isrg35 > div.framer-13kcr14 > h1'; 
  
  async checkLogoofTheMainPage(): Promise<void> {
    this.verifyText(this.logoLocator, TextConstants.WELCOME_MESSAGE);
  }
 
}