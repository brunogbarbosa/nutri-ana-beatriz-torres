export const site = {
  name: "Ana Beatriz Torres",
  profession: "Nutricionista",
  title: "Ana Beatriz Torres | Nutricionista em Belém e online",
  // TODO: confirmar o número exato de WhatsApp com a profissional. O link da
  // bio do Instagram (@nutribiatorres) é o link de mensagem do WhatsApp
  // abaixo; ele não expõe o número, então todos os CTAs apontam para ele.
  phone: "",
  displayPhone: "",
  contactUrl: "https://wa.me/message/7UELGNEOMGZYA1",
  instagram: "https://www.instagram.com/nutribiatorres/",
  instagramHandle: "@nutribiatorres",
  description:
    "Ana Beatriz Torres, nutricionista em Belém (PA) e online (CRN7 20624). Acompanhamento para construir um corpo que te deixe segura, ajustando os padrões que sabotam a alimentação.",
};

export function bookingLink(_kind?: "presencial" | "online" | "geral") {
  // Sem número confirmado, o agendamento passa pelo link da bio (WhatsApp).
  return site.contactUrl;
}
