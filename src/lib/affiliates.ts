// Páginas de afiliado: shoppfy.site/<slug> mostra a mesma página de vendas,
// só que os botões de compra levam pro link de afiliado (code=...) da pessoa.
// Pra adicionar um afiliado novo: uma entrada aqui e pronto.
export type CheckoutLinks = { monthly: string; lifetime: string };

export const DEFAULT_CHECKOUT: CheckoutLinks = {
  monthly: "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=wrtzxwu",
  lifetime: "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=qlfvx7s",
};

export const AFFILIATES: Record<string, CheckoutLinks> = {
  online: {
    monthly:
      "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?code=1kt9m1r&offer=wrtzxwu",
    lifetime:
      "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?code=1kt9m1r&offer=qlfvx7s",
  },
  store: {
    monthly:
      "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?code=4uwti8a&offer=wrtzxwu",
    lifetime:
      "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?code=4uwti8a&offer=qlfvx7s",
  },
  // shoppfy.site/shop e shop.shoppfy.site (rewrite em next.config.ts).
  shop: {
    monthly:
      "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?code=1ayti1x&offer=wrtzxwu",
    lifetime:
      "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?code=1ayti1x&offer=qlfvx7s",
  },
  // shoppfy.site/meta: leads dos anúncios da Meta (Campanha 1, nov/2026). Sem afiliado;
  // a UTM chega no webhook da Applyfy (trackProps) e separa essas vendas das da live.
  meta: {
    monthly:
      "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=wrtzxwu&utm_source=meta&utm_medium=whatsapp&utm_campaign=c1-shopee-nov26",
    lifetime:
      "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=qlfvx7s&utm_source=meta&utm_medium=whatsapp&utm_campaign=c1-shopee-nov26",
  },
  // shoppfy.site/tiktok: leads dos anuncios do TikTok (Teste 1, nov/2026). Sem afiliado; a UTM separa essas vendas.
  tiktok: { monthly: "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=wrtzxwu&utm_source=tiktok&utm_medium=whatsapp&utm_campaign=teste1-shopee-nov26", lifetime: "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=qlfvx7s&utm_source=tiktok&utm_medium=whatsapp&utm_campaign=teste1-shopee-nov26" },
  // shoppfy.site/meta-fb2, /meta-g2 e /meta-g3: um link por anuncio da Meta (nov/2026). utm_content diz qual video vendeu.
  "meta-fb2": { monthly: "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=wrtzxwu&utm_source=meta&utm_medium=whatsapp&utm_campaign=c1-shopee-nov26&utm_content=fb2", lifetime: "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=qlfvx7s&utm_source=meta&utm_medium=whatsapp&utm_campaign=c1-shopee-nov26&utm_content=fb2" },
  "meta-g2": { monthly: "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=wrtzxwu&utm_source=meta&utm_medium=whatsapp&utm_campaign=c1-shopee-nov26&utm_content=g2", lifetime: "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=qlfvx7s&utm_source=meta&utm_medium=whatsapp&utm_campaign=c1-shopee-nov26&utm_content=g2" },
  "meta-g3": { monthly: "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=wrtzxwu&utm_source=meta&utm_medium=whatsapp&utm_campaign=c1-shopee-nov26&utm_content=g3", lifetime: "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=qlfvx7s&utm_source=meta&utm_medium=whatsapp&utm_campaign=c1-shopee-nov26&utm_content=g3" },
  // Funil do diagnostico (nogueiraecomm.site -> WhatsApp), nov/2026. O "ref" da mensagem do lead diz qual link mandar.
  "diag": { monthly: "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=wrtzxwu&utm_source=meta&utm_medium=diagnostico&utm_campaign=site-diag-nov26&utm_content=diag", lifetime: "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=qlfvx7s&utm_source=meta&utm_medium=diagnostico&utm_campaign=site-diag-nov26&utm_content=diag" },
  "diag-g2": { monthly: "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=wrtzxwu&utm_source=meta&utm_medium=diagnostico&utm_campaign=site-diag-nov26&utm_content=diag-g2", lifetime: "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=qlfvx7s&utm_source=meta&utm_medium=diagnostico&utm_campaign=site-diag-nov26&utm_content=diag-g2" },
  "diag-g3": { monthly: "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=wrtzxwu&utm_source=meta&utm_medium=diagnostico&utm_campaign=site-diag-nov26&utm_content=diag-g3", lifetime: "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=qlfvx7s&utm_source=meta&utm_medium=diagnostico&utm_campaign=site-diag-nov26&utm_content=diag-g3" },
  // Leads que vieram pelo YouTube (ref: yt)
  "yt": { monthly: "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=wrtzxwu&utm_source=youtube&utm_medium=diagnostico&utm_campaign=yt-organico&utm_content=yt", lifetime: "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=qlfvx7s&utm_source=youtube&utm_medium=diagnostico&utm_campaign=yt-organico&utm_content=yt" },
  // Grupo gratuito do WhatsApp (leads que chegaram ao pitch e nao compraram), nov/2026
  comunidade: { monthly: "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=wrtzxwu&utm_source=whatsapp&utm_medium=grupo&utm_campaign=comunidade-nov26&utm_content=comunidade", lifetime: "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?offer=qlfvx7s&utm_source=whatsapp&utm_medium=grupo&utm_campaign=comunidade-nov26&utm_content=comunidade" },
  // shoppfy.site/oficial (06/12/2026).
  oficial: {
    monthly:
      "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?code=083db90&offer=wrtzxwu",
    lifetime:
      "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?code=083db90&offer=qlfvx7s",
  },
  // shoppfy.site/pro (06/12/2026): afiliado cf6k1xd, produto "Shoppfy Oficial" na Applyfy.
  pro: {
    monthly:
      "https://checkout.applyfy.com.br/checkout/cmv9bukcl12g201ooy9jf1qjd?code=cf6k1xd&offer=IU08K6O",
    lifetime:
      "https://checkout.applyfy.com.br/checkout/cmv9bukcl12g201ooy9jf1qjd?code=cf6k1xd&offer=GI2QC0F",
  },
  // shoppfy.site/vip (09/12/2026): afiliado izc91w0.
  vip: {
    monthly:
      "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?code=izc91w0&offer=wrtzxwu",
    lifetime:
      "https://checkout.applyfy.com.br/checkout/cmrujoz4g08o101oruu9qhwnu?code=izc91w0&offer=qlfvx7s",
  },
};
