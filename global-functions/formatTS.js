import * as ExternalPackages from '../custom-files/ExternalPackages';

const formatTS = (tsObj, formatStr) => {
  return ExternalPackages.dateFNSFormat(tsObj, formatStr || 'yyyy-MM-dd');
};

export default formatTS;
