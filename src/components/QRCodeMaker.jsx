import React from 'react';
import { QRCode } from 'react-qrcode-logo';
import { orgConfig } from '../data/config.jsx'; 

const QRCodeMaker = () => {
  const baseUrl = window.location.origin;
  const destinationUrl = `${baseUrl}/connect`;

  // 2. Download Logic
  const downloadQRCode = () => {
    const canvas = document.getElementById("my-qr-code");
    if (canvas) {
      const pngUrl = canvas.toDataURL("image/png");
      const downloadLink = document.createElement("a");
      downloadLink.href = pngUrl;
      downloadLink.download = "bipard-social-qr.png";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    }
  };

  return (
    <div className="qr-maker">
      <h2>Scan to Connect</h2>
      
      <div className="qr-box">
        <QRCode
          id="my-qr-code" 
          value={destinationUrl} 
          ecLevel="H"
          quietZone={20}
          
          
          size={500}
          bgColor="white"
          fgColor="#002D62"
          
          // Logo Settings
          logoImage={orgConfig.avatar}
          logoWidth={120}
          logoHeight={120}
          logoPadding={2}
          logoPaddingStyle="circle"
          removeQrCodeBehindLogo={true}
          
          // ROUNDED CORNERS (The "Eyes")
          // This makes the 3 big corner markers rounded
          eyeRadius={[
            { // Top Left
              outer: [10, 10, 10, 10],
              inner: [4, 4, 4, 4],
            },
            { // Top Right
              outer: [10, 10, 10, 10],
              inner: [4, 4, 4, 4],
            },
            { // Bottom Left
              outer: [10, 10, 10, 10],
              inner: [4, 4, 4, 4],
            },
          ]}
          
          
          qrStyle="squares" 
        />
      </div>

      <div className="url-preview">
        Links to: <code>{destinationUrl}</code>
      </div>

      <button onClick={downloadQRCode} className="download-btn">
        Download QR Image
      </button>
    </div>
  );
};

export default QRCodeMaker;