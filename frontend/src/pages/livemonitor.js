import React, {
  useEffect,
  useState
} from "react";

export default function LiveMonitor() {

  const [heartRate,
    setHeartRate] =
    useState(75);

  const [oxygen,
    setOxygen] =
    useState(98);

  useEffect(() => {

    const timer =
      setInterval(() => {

        setHeartRate(
          Math.floor(
            Math.random()*30
          ) + 70
        );

        setOxygen(
          Math.floor(
            Math.random()*5
          ) + 95
        );

      },3000);

    return () =>
      clearInterval(timer);

  },[]);

  return (

    <div
      style={{
        padding:"20px"
      }}
    >

      <h1>
        🫀 Live Monitoring
      </h1>

      <div>

        <h2>
          Heart Rate:
          {heartRate} BPM
        </h2>

        <h2>
          Oxygen:
          {oxygen}%
        </h2>

      </div>

    </div>

  );

}