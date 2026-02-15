import * as GoogleLibPhoneNumber from '../custom-files/GoogleLibPhoneNumber';

const formatPhoneNumberAYG = input => {
  if (!input) return '';
  const { formatter } = GoogleLibPhoneNumber;
  if (input.length <= 14 || input.length == 17) {
    formatter.clear();
    let output;
    for (c of input.replace(/[^0-9]/g, '')) {
      output = formatter.inputDigit(c);
    }
    console.log('fmtr ', output);
    return output;
  }
  return input.slice(13); // when length is more than 14 start number with last digit
};

export default formatPhoneNumberAYG;
