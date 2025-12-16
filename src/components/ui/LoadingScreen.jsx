import React from "react";

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 flex items-center justify-center backdrop-blur-xl z-50">
      <div className="text-center">
        <img src="https://mei.com.iq/assets/images/Group%208.png" alt="" />
      </div>
    </div>
  );
};

export default LoadingScreen;
