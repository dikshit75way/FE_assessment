import emailjs from "emailjs-com";

 interface props {
  name : string ;
  email : string ;
  date : string | Date | any ;
  time : string ;
  service : string ;
  doctor : string ;
 }

export const sendBookingEmail = async (data : props) => {
  try {
    console.log("debbuging the data in sendemaill utils" , data);
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        user_name: data.name,
        user_email: "dikshitrawal923@gmail.com",
        appointment_date: data.date,
        appointment_time: data.time,
        service_name: data.service,
        doctor_name: data.doctor,
        clinic_name: "Your Clinic"
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );

    console.log("Booking email sent!");
  } catch (error) {
    console.error("Email sending failed:", error);
  }
};
