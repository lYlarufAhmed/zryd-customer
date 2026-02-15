const generateQRCodeUrl = (urlEncoded, height, weight) => {
  let url = `https://api.qrserver.com/v1/create-qr-code/?data=${encodeURI(
    urlEncoded
  )}&size=${height || 400}x${weight || 400}`;

  // console.log('generated url ', url)

  return url;
};

export default generateQRCodeUrl;
