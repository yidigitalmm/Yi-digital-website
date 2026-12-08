import { getWork } from "./cms/content.ts";
import type { Locale } from "./content.ts";

export const exporterCasePath = "/our-work/sein-htan-pin";
const heroImage = "/images/projects/sein-htan-pin-hero.webp";

const copy = {
  en: {
    title: "Sein Htan Pin | Website for a Myanmar Bean Exporter",
    heading: "A website for Myanmar bean exporter Sein Htan Pin",
    imageAlt: "Sein Htan Pin homepage hero showing a basket of black matpe and links to products and enquiries",
    description: "How Yi Digital built a company profile, product and export overview, and a clear trade enquiry path for Myanmar bean exporter Sein Htan Pin.",
    sections: [
      ["The brief", "Sein Htan Pin needed one place to introduce its Myanmar beans and pulses business to overseas buyers. A prospective importer should be able to see what the company supplies, understand how it prepares orders for export, and know who to contact about pricing or shipment."],
      ["How we organized it", "The homepage gives buyers two clear next steps: browse products or send an enquiry. We made Black Matpe (Urad) the featured product and grouped its grades, origins, packaging options, and container capacity together. A separate processing section explains cleaning, sorting, inspection, and packing."],
      ["What we delivered", "Yi Digital delivered a company profile, a product catalog, a view of the processing facilities, and a trade enquiry section with direct phone and email contact. Sein Htan Pin can now share one link with buyers who need to check product specifications or discuss pricing and FOB shipment from Yangon."],
    ],
    link: "Read the Sein Htan Pin case study",
    back: "See all projects",
    visit: "Visit the Sein Htan Pin website",
    services: "Compare website packages",
  },
  my: {
    title: "Sein Htan Pin | မြန်မာပဲမျိုးစုံ ပို့ကုန်လုပ်ငန်းအတွက် ဝဘ်ဆိုက်",
    heading: "မြန်မာပဲမျိုးစုံ ပို့ကုန်လုပ်ငန်း Sein Htan Pin အတွက် ဝဘ်ဆိုက်",
    imageAlt: "မတ်ပဲထည့်ထားသောခြင်းနှင့် ထုတ်ကုန်ကြည့်ရန်၊ ဆက်သွယ်မေးမြန်းရန် လင့်ခ်များပါဝင်သည့် Sein Htan Pin ဝဘ်ဆိုက်၏ မျက်နှာဖုံး",
    description: "Sein Htan Pin အတွက် ကုမ္ပဏီမိတ်ဆက်၊ ထုတ်ကုန်နှင့် ပို့ကုန်အချက်အလက်၊ ကုန်သွယ်ရေးဆိုင်ရာ ဆက်သွယ်ရန်အချက်အလက်များကို Yi Digital တည်ဆောက်ပေးခဲ့ပုံ။",
    sections: [
      ["လုပ်ငန်း၏ လိုအပ်ချက်", "Sein Htan Pin သည် မြန်မာ့ပဲမျိုးစုံ ပို့ကုန်လုပ်ငန်းကို နိုင်ငံခြားဝယ်ယူသူများထံ မိတ်ဆက်နိုင်မည့် ဝဘ်ဆိုက်တစ်ခု လိုအပ်ခဲ့သည်။ တင်သွင်းသူများက ရရှိနိုင်သည့် ထုတ်ကုန်များ၊ ပို့ကုန်အတွက် ပြင်ဆင်ပုံနှင့် ဈေးနှုန်း သို့မဟုတ် ပို့ဆောင်ရေးအတွက် ဆက်သွယ်ရမည့်သူကို တစ်နေရာတည်းတွင် သိနိုင်ရန် ရည်ရွယ်ခဲ့သည်။"],
      ["အချက်အလက်များကို စီစဉ်ပုံ", "ပင်မစာမျက်နှာမှ ထုတ်ကုန်များ ကြည့်ရှုရန် သို့မဟုတ် တိုက်ရိုက်မေးမြန်းရန် ရွေးချယ်နိုင်ပါသည်။ မတ်ပဲကို အဓိကထုတ်ကုန်အဖြစ် ဖော်ပြပြီး အဆင့်အမျိုးအစား၊ မူရင်းဒေသ၊ ထုပ်ပိုးမှုနှင့် ကွန်တိန်နာတစ်လုံး၏ ဆံ့ဝင်ပမာဏကို တစ်နေရာတည်းတွင် စုစည်းထားပါသည်။ သန့်စင်ခြင်း၊ ရွေးချယ်ခြင်း၊ စစ်ဆေးခြင်းနှင့် ထုပ်ပိုးခြင်းတို့ကို သီးခြား အပိုင်းတစ်ခုတွင် ဖော်ပြထားပါသည်။"],
      ["ရရှိခဲ့သည့် ဝဘ်ဆိုက်", "Yi Digital က ကုမ္ပဏီမိတ်ဆက်၊ ထုတ်ကုန်စာရင်း၊ စက်ရုံနှင့် သိုလှောင်ရုံ မိတ်ဆက်အပိုင်း၊ ဖုန်းနှင့် အီးမေးလ်ဖြင့် တိုက်ရိုက်မေးမြန်းနိုင်သည့် အပိုင်းတို့ကို တည်ဆောက်ပေးခဲ့သည်။ ယခုအခါ Sein Htan Pin သည် ထုတ်ကုန်အသေးစိတ်၊ ဈေးနှုန်းနှင့် ရန်ကုန်မှ FOB စနစ်ဖြင့် ပို့ဆောင်မှုကို ဆွေးနွေးလိုသူများထံ လင့်ခ်တစ်ခုတည်း မျှဝေနိုင်ပါသည်။"],
    ],
    link: "Sein Htan Pin ပရောဂျက်အကြောင်း ဖတ်ရန်",
    back: "ပရောဂျက်အားလုံး ကြည့်ရန်",
    visit: "Sein Htan Pin ဝဘ်ဆိုက်သို့ သွားရန်",
    services: "ဝဘ်ဆိုက် ပက်ကေ့ချ်များ နှိုင်းယှဉ်ရန်",
  },
};

export function exporterCaseStudy(locale: Locale) {
  const project = getWork(locale).find(item => item.id === "2");
  return { ...copy[locale], heroImage, project };
}
