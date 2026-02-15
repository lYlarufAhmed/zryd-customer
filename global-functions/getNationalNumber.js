import * as GoogleLibPhoneNumber from '../custom-files/GoogleLibPhoneNumber';

const getNationalNumber = inputNumber => {
  const { phoneUtil } = GoogleLibPhoneNumber;

  const number = phoneUtil.parseAndKeepRawInput(inputNumber, 'US');

  // Print the phone's national number.
  console.log('national number ', number.getNationalNumber());

  return number.getNationalNumber();
};

export default getNationalNumber;
