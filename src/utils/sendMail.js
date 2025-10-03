import emailjs from "@emailjs/browser";


const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export const sendMail = async (templateParams) => {


  try {
    const response = await emailjs.send(
      serviceId,
      templateId,
      templateParams,
      publicKey
    );
   
    return { success: true, response };
  } catch (error) {
    return { success: false, error };
  }
};
