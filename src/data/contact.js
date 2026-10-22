export const contactDetails = {
  phone: "+63 905 944 8960",
  phoneRaw: "+639059448960",
  whatsappPhone: "639059448960",
  email: "angelsamtravelandtours@gmail.com",
  location: "Zamora St., Poblacion, Mariveles, Bataan",
  whatsappUrl: "https://api.whatsapp.com/send",
};

export function buildWhatsAppUrl(message = "") {
  const params = new URLSearchParams({ phone: contactDetails.whatsappPhone });

  if (message) {
    params.set("text", message);
  }

  return `${contactDetails.whatsappUrl}?${params.toString()}`;
}
