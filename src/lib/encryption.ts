import Cryptr from "cryptr";

const getCryptr = () => {
  const secret = process.env.ENCRYPTION_KEY || "syncengine-default-secret-key-32chars";
  return new Cryptr(secret);
};

export const encrypt = (text: string) => getCryptr().encrypt(text);
export const decrypt = (text: string) => getCryptr().decrypt(text);

