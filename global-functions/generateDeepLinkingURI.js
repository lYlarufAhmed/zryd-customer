import * as ExternalPackages from '../custom-files/ExternalPackages';

const generateDeepLinkingURI = path => {
  return `https://deeplinking-proxy.netlify.app/common?deepLinkTo=${ExternalPackages.makeRedirectUri(
    {
      scheme: undefined,
      path,
    }
  )}`;
};

export default generateDeepLinkingURI;
