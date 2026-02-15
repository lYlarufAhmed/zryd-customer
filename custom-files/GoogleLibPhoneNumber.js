import { PhoneNumberUtil, AsYouTypeFormatter } from 'google-libphonenumber';

const formatter = new AsYouTypeFormatter('US');
const phoneUtil = new PhoneNumberUtil();

export { phoneUtil, formatter };
