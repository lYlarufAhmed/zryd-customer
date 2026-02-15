import * as ExternalPackages from '../custom-files/ExternalPackages';

const showBasicFlashMessage = (
  message,
  type,
  duration,
  color,
  bgColor,
  floating
) => {
  try {
    ExternalPackages.showMessage({
      message: message,
      type: type ? (type == 'error' ? 'danger' : type) : 'success',
      duration: duration || 3000,
      color: color,
      backgroundColor: bgColor,
      floating: floating,
    });
  } catch (e) {
    console.log(e.message);
  }
};

export default showBasicFlashMessage;
