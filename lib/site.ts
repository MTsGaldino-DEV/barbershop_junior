// Dados da barbearia. Fontes: Instagram @barbershop_juniorr e agenda Cashbarber (13/12/2026).

export const site = {
  name: "Barbershop Junior",
  since: 2020,
  instagram: {
    handle: "@barbershop_juniorr",
    url: "https://www.instagram.com/barbershop_juniorr/",
    // Abre direto a conversa no Direct (usado enquanto não houver número de WhatsApp).
    dm: "https://ig.me/m/barbershop_juniorr",
  },
  // Agenda online (funil da Cashbarber: apresentação, conta, serviço, barbeiro e horário).
  agenda: "https://cashbarber.com.br/Barbershopjunior",
  whatsapp: {
    // TODO: número do WhatsApp da barbearia, só dígitos com 55 e DDD (ex.: 5533999999999).
    // Com ele preenchido, os cards passam a abrir o WhatsApp com a mensagem já escrita.
    number: "",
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

export const canPrefillWhatsapp = site.whatsapp.number !== "";

/** WhatsApp com a mensagem pronta; sem número configurado, abre o Direct do Instagram. */
export function whatsappUrl(text: string) {
  return canPrefillWhatsapp
    ? `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`
    : site.instagram.dm;
}
