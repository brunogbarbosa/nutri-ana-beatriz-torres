# Ana Beatriz Torres — Nutricionista em Belém e online

Site institucional de Ana Beatriz Torres (@nutribiatorres), nutricionista em
Belém (PA) e online, CRN7 20624 (informado na bio do Instagram). Proposta
dela no perfil: ajudar a construir um corpo que deixe a paciente segura,
ajustando os padrões que sabotam a alimentação, com o Método Flow.

Base: template Editorial Oliva Premium (Next.js App Router, TypeScript,
fontes locais Cormorant Garamond + Instrument Sans), personalizado com
paleta vinho/bordô, marfim, carvão e dourado quente (das fotos dela) e
monograma AB. Nav sem sombra/gradiente escuro no hero.

## Contato e pendências

- O link da bio do Instagram é https://wa.me/message/7UELGNEOMGZYA1
  (link de mensagem do WhatsApp). Ele **não expõe o número exato**; por
  isso todos os CTAs apontam para esse link e há um `TODO` em
  `lib/site.ts`. Ao confirmar o número, troque `contactUrl` pelo link
  `https://api.whatsapp.com/send?phone=55...`.
- Pendências antes de divulgar: confirmar número de WhatsApp e
  endereço/horários do atendimento presencial com a profissional. Nenhum
  desses dados foi inventado no site. O CRN7 20624 veio da bio pública.

## Desenvolvimento

```sh
npm ci
npm run dev
npm run build
npm run typecheck
```

## Deploy (Vercel)

1. Importe este repositório na Vercel (framework Next.js detectado automaticamente).
2. Nenhuma variável de ambiente é obrigatória. Opcional: `NEXT_PUBLIC_SITE_URL`
   com a URL pública final para metadados absolutos.
3. Deploy a partir da branch `main`.
