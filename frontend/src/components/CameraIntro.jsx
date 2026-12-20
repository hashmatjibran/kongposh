
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import "../styles/cameraIntro.css";

import logoimage from "../assets/images/logo.png";
import cameraImage from "../assets/images/Cinematic Camera in Purple and Orange Smoke.png";
export default function CameraIntro() {
  const [visible, setVisible] = useState(false);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    const alreadyPlayed = sessionStorage.getItem("kong-posh-intro");

    if (!alreadyPlayed) {
      setVisible(true);

      const timer = setTimeout(() => {
        setFinished(true);
        sessionStorage.setItem("kong-posh-intro", "true");
      }, 4200);

      return () => clearTimeout(timer);
    }

    setFinished(true);
  }, []);

  const skipIntro = () => {
    sessionStorage.setItem("kong-posh-intro", "true");
    setFinished(true);
  };

  return (
    <AnimatePresence>
      {visible && !finished && (
        <motion.div
          className="camera-intro"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="camera-scene"
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2 }}
          >
            <motion.img
              className="camera-image"
              src={cameraImage}
              alt="Professional camera"
              initial={{ scale: 1 }}
              animate={{ scale: 9 }}
              transition={{
                delay: 1.3,
                duration: 2.7,
                ease: [0.76, 0, 0.24, 1],
              }}
            />

            <div className="camera-vignette" />

            
<motion.div
  className="camera-brand"
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ delay: 0.7, duration: 1 }}
>
  <img
    src={logoimage}
    alt="Kong Posh Studios"
    className="intro-logo"
  />
</motion.div>

            <motion.p
              className="camera-loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0.6] }}
              transition={{ delay: 1, duration: 1.5 }}
            >
              CAPTURING MOMENTS...
            </motion.p>
          </motion.div>

          <button className="skip-intro" onClick={skipIntro}>
            SKIP INTRO <span>→</span>
          </button>

          <motion.div
            className="camera-flash"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 0, 0.9, 0] }}
            transition={{
              delay: 3.75,
              duration: 0.45,
            }}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
