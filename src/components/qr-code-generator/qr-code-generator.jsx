import { useState } from "react";
import QRCode from "react-qr-code";

const QRCodeGenerator = () => {
  const [qrCode, setQrCode] = useState("");
  const [input, setInput] = useState("");
  const handleClick = () => {
    setQrCode(input);
    setInput("");
  };
  return (
    <div className="qr-container">
      <h1>QR CODE GENERATOR</h1>
      <div>
        <input
          type="text"
          name="qr-code"
          value={input}
          placeholder="Enter your value here"
          onChange={(e) => setInput(e.target.value)}
        />
        <button
          onClick={handleClick}
          disabled={input && input.trim() !== "" ? false : true}
        >
          Generate
        </button>
      </div>
      <div className="qr">
        <QRCode id="qr-code-value" value={qrCode} size={400} bgColor="#fff" />
      </div>
    </div>
  );
};

export default QRCodeGenerator;
