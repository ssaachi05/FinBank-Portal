export const login = async () => {
  return new Promise((resolve) =>
    setTimeout(() => {
      resolve({
        token: "mock-jwt-token",
        trustScore: 85,
      });
    }, 600)
  );
};

export const transfer = async (trustScore, amount) => {
  return new Promise((resolve) =>
    setTimeout(() => {
      if (trustScore < 75 || amount > 1500) {
        resolve({ status: "STEP_UP_REQUIRED" });
        return;
      }

      resolve({
        status: "SUCCESS",
        trustScore: Math.max(40, trustScore - 5),
      });
    }, 700)
  );
};

export const verifyPin = async (pin) => {
  return new Promise((resolve) =>
    setTimeout(() => {
      if (pin !== "123456") {
        resolve({ status: "FAILED" });
        return;
      }

      resolve({
        status: "VERIFIED",
        trustScore: 90,
      });
    }, 650)
  );
};
