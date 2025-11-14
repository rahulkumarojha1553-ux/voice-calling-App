import React, { useEffect, useRef, useState } from "react";
import { ZegoUIKitPrebuilt } from "@zegocloud/zego-uikit-prebuilt";
import { ZIM } from "zego-zim-web";

const App = () => {
  const callContainer = useRef(null);
  const [joined, setJoined] = useState(false);

  const appID = 306636444;
  const serverSecret = "5b633dba22a282b03b4d93f95eb704a5";

  const userID = "user" + Math.floor(Math.random() * 1000);
  const userName = "name_" + userID;

  const token = ZegoUIKitPrebuilt.generateKitTokenForTest(
    appID,
    serverSecret,
    null,
    userID,
    userName
  );

  const zpRef = useRef(null);

  useEffect(() => {
    const zp = ZegoUIKitPrebuilt.create(token);
    zpRef.current = zp;
    zp.addPlugins({ ZIM });
  }, [token]);

  const invite = async (callType) => {
    const targetID = prompt("Enter User ID to call");
    if (!targetID) return;
    try {
      await zpRef.current.sendCallInvitation({
        callees: [{ userID: targetID, userName: "remote_" + targetID }],
        callType,
        timeout: 60,
      });

      // ✅ join video room after sending call
      if (callType === ZegoUIKitPrebuilt.InvitationTypeVideoCall) {
        setJoined(true);
        setTimeout(() => {
          zpRef.current.joinRoom({
            container: callContainer.current,
            scenario: { mode: ZegoUIKitPrebuilt.OneONoneCall },
          });
        }, 500);
      }
    } catch (err) {
      console.error("Error:", err);
    }
  };

  // when accepted, show video
  if (joined) {
    return (
      <div
        ref={callContainer}
        className="w-full h-screen bg-black flex items-center justify-center"
      />
    );
  }

  return (
    <div className="w-full h-screen bg-gradient-to-b from-[#1a2229] to-black flex items-center justify-center">
      <div className="w-[500px] h-[400px] bg-[#1a2026] border border-[#313030] rounded-2xl shadow-lg flex flex-col items-center justify-center gap-6">
        <h2 className="text-white text-[20px]">
          <span className="text-blue-500">UserName:</span> {userName}
        </h2>
        <h2 className="text-white text-[20px]">
          <span className="text-blue-500">UserID:</span> {userID}
        </h2>

        <div className="flex flex-col gap-4 mt-6">
          <button
            onClick={() =>
              invite(ZegoUIKitPrebuilt.InvitationTypeVoiceCall)
            }
            className="w-[200px] h-[50px] bg-white text-black rounded-2xl text-[18px] font-semibold hover:bg-blue-200 transition-all"
          >
            Voice Call
          </button>

          <button
            onClick={() =>
              invite(ZegoUIKitPrebuilt.InvitationTypeVideoCall)
            }
            className="w-[200px] h-[50px] bg-white text-black rounded-2xl text-[18px] font-semibold hover:bg-blue-200 transition-all"
          >
            Video Call
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;





