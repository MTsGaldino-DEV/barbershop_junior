// Dados da barbearia. Fontes: Instagram @barbershop_juniorr e agenda Cashbarber (13/12/2026).

export const site = {
  name: "Barbershop Junior",
  since: 2020,
  instagram: {
    handle: "@barbershop_juniorr",
    url: "https://www.instagram.com/barbershop_juniorr/",
  },
  // Agenda online (funil da Cashbarber: apresentação, conta, serviço, barbeiro e horário).
  agenda: "https://cashbarber.com.br/Barbershopjunior",
  whatsapp: {
    // (33) 9849-3579, só dígitos com 55 e DDD.
    number: "553398493579",
  },
  address: {
    street: "Rua da Mica, 25",
    district: "São Raimundo",
    city: "Governador Valadares",
    state: "MG",
  },
} as const;

const utm = "utm_source=instagram&utm_medium=bio&utm_campaign=links";
export const AGENDA_URL = `${site.agenda}?${utm}`;

export const mapsQuery = encodeURIComponent(
  `${site.address.street}, ${site.address.district}, ${site.address.city} - ${site.address.state}`,
);

/** WhatsApp da barbearia com a mensagem já escrita. */
export function whatsappUrl(text: string) {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;
}
