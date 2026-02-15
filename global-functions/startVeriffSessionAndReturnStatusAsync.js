import * as ExternalPackages from '../custom-files/ExternalPackages';

const startVeriffSessionAndReturnStatusAsync = async url => {
  const { VeriffSdk } = ExternalPackages;

  var result = await VeriffSdk.launchVeriff({ sessionUrl: SESSION_URL });
  switch (result.status) {
    case VeriffSdk.statusDone:
      return 'susscess';
      break;
    case VeriffSdk.statusCanceled:
      // user canceled the flow before completing
      return 'canceled';
      break;
    case VeriffSdk.statusError:
      // the flow could not be completed due to an error

      console.log('Veriff verification failed with error= ' + result.error);
      return 'error';
      break;
  }
};

export default startVeriffSessionAndReturnStatusAsync;
