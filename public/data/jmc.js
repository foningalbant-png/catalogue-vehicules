// Sources JMC : site export officiel jmcg-global.com (+ galerie presse paultan.org pour le Vigus Pro)
import { range } from "./helpers.js";

const PG = "/portal-saas/pg2024091816575240554/cms/";
const HOST = {
  "0": "https://omo-oss-image.thefastimg.com" + PG + "image/",
  "1": "https://omo-oss-image1.thefastimg.com" + PG + "image/",
  v: "https://omo-oss-video110.thefastvideo.com" + PG + "vedio/",
};

// Décode la liste compacte relevée sur le site officiel : 1er caractère = serveur, reste = fichier
function jmcg(list, category) {
  const images = [];
  const videos = [];
  for (const code of list.trim().split(/\s+/)) {
    const url = HOST[code[0]] + code.slice(1);
    if (code[0] === "v") videos.push({ type: "mp4", title: "Vidéo de présentation officielle", url });
    else images.push({ url, category, preview: /\.jpg$/.test(url) ? url + "_1180xaf.jpg" : undefined });
  }
  return { images, videos };
}

function merge(...parts) {
  return {
    images: parts.flatMap((p) => p.images),
    videos: parts.flatMap((p) => p.videos),
  };
}

const VIGUS_PLUS = jmcg(`1c86df187-f983-4e9e-a7fb-325518a9e014.png v0c598d2a-abab-4808-8510-12398a14eb2c.mp4 0eaf5be2b-294d-4812-8c88-86d7b3ab53fd.jpg 0fc534abe-8ed1-44ef-9d09-d4a1b254af50.jpg 0aeb577c7-5ae1-4555-9105-d23714f7e46b.jpg 01013f4c2-1673-4ebb-8b07-f967b90d8db0.jpg 022919872-7ce2-401d-9373-491cf0ced4cb.jpg 0474b02ee-de43-4769-9bc6-0a2adcc8788a.jpg 0a2b5c5ff-8938-4a9a-9016-5110253bd590.jpg 085256bbd-73c7-452d-9c12-f1a581e81c5d.jpg 0e195847a-a140-4cca-89b3-76b1a55eaec9.jpg 09d5b1659-03fe-4891-b6c7-e04b46485506.jpg 0a4eb9c2c-3f29-459f-ba71-c995eac03303.png 0f91bfe0a-d53b-4acd-a437-c0a5a27462be.png 0d614e0f6-b625-4081-a52d-cae6998a9082.png 0ce4e54c1-7381-4dbb-9f0f-75ff28cae94b.png 0a7d6f1ad-5627-49a7-bc52-8290026e52ba.png 0b1c43713-4b38-4bcf-a0d6-9b5e1215d99c.png 05889face-c31a-4625-86db-3d37dd746f92.png`, "Photos officielles");

const VIGUS = jmcg(`vef8cef30-bf00-4de3-9acb-73ab52fbed21.mp4 0435cc3f2-e868-4263-92e3-26e10f055d30.jpg 0433b73d1-a7a9-433b-9b52-3dd1f9cca9c9.jpg 0cb3b57ae-bb53-46e9-998f-b38275d19441.jpg 0814a3c57-771a-459a-9ab5-f43d9536b3a4.jpg 095afc027-1428-4dca-a74a-eefc16df6c7b.jpg 026746ab7-501b-44a5-8431-f4fd70144f93.jpg 0528972cd-5718-4fbb-9f17-09251eb152fb.jpg 0b8780687-4edd-4173-879e-5651b6d6f12a.jpg 044547a0f-eb3d-49f4-8933-acfab45752b4.jpg 081b9901c-bea8-4664-a673-40d5c07d63af.png 0b5824c64-8138-46eb-b326-8123e1d968b5.png 0c1af21b6-ce58-4099-8281-1c4b212280ef.png 0e3815e0e-07e5-4475-89d9-a7a27fbb5b12.png 06f2f7c03-e1e6-4e00-be2d-854ae07d3cbb.png 054042b14-1167-4762-a38e-8ff7587e9335.png 01d7df371-ba46-487a-9f5a-17e182dfaaba.jpg`, "Photos officielles");

const GRAND_AVENUE = jmcg(`1237a2455-0927-4975-b568-6fcd3b107754.png v8748a080-1877-4c2e-bb47-9636dfdc56f8.mp4 01641d606-aa62-4391-9cf0-4160f8ed3238.jpg 0ee0d5add-2735-4ba2-8593-50f7cfc7a677.png 00bcad071-8567-4cbe-bbe5-5ab028417444.png 0f484d43e-ad88-4229-bd42-d647b853d9e2.png 008ea6897-7c0c-4689-bc5c-c634796f3034.jpg 0778f8b80-34fd-4bb9-86f8-23d085cb48c1.jpg 0836c068a-7b40-4c81-8753-b151e3127fdc.png 0bc106448-6dc3-4bde-86de-d793f7341b13.jpg 099a72987-1c56-499d-82ed-24b22694df66.jpg 036927470-1556-4680-be25-35a2fba9478e.jpg 0f2ac5fcc-b2b5-42c6-bfff-b967c3f141ba.jpg 0deddd61f-68f0-486b-8c70-29ccba753457.jpg 0edd6725a-640b-4a09-95a5-5ff5913e2991.jpg 05998cba7-ad25-4bb0-84eb-ea54da971fa4.jpg 05d87d547-9468-493c-b332-5dc8c3d45bc7.jpg 03a194d76-bc22-43e5-804e-9ced57c6babb.jpg`, "Grand Avenue");

const GRAND_AVENUE_PRO = jmcg(`113c85853-4135-47df-8232-d1989bf53da3.png vd4476316-98e5-4a9d-b0f2-ae8841fcf71a.mp4 002e839ac-9ffa-4d53-9912-8caaa9186ecd.jpg 012f67523-e5bf-4cf5-9230-d9c95b92c29f.jpg 063ddf78e-050f-4ff2-a3cf-c0253a33a5ec.jpg 0bf12f127-10c4-499c-b113-c98e2d8420c1.jpg 047438a20-a4c6-4cc1-a360-71135b5605f1.jpg 0d64148c9-39e2-4775-9ab5-237ccb8b06ca.jpg 0b5d6f77c-47e6-46a5-b488-23c4b23573e1.jpg 004d80924-bf36-42fa-a44c-bdeff451d1ed.jpg 04a8f9ec7-9075-402d-aee5-cecb4529067b.jpg 03467b477-099c-4b48-ac6e-c3cdaa26363f.jpg 07bafd6bc-b0ba-4478-b343-66b8ac844f74.jpg 0710f2c0a-a3de-45ee-99fb-5d31c2e3103a.jpg 0d759c749-8899-48b6-8378-e5f29bb6da25.jpg 0f8fd0fde-fc53-4c59-8611-8cca1d97007c.jpg 0e9d6a888-78f1-43d7-b7b8-e857c4a36828.jpg 0f41b8a85-c27a-4800-81f3-1496e241d402.jpg 02aeffb5a-1b84-4dae-999c-70632eacd04a.jpg 09e1d5c32-3702-49bf-bbb7-2a715238eb14.jpg 021c24a94-c005-48c0-b646-99d29c50cc1b.jpg 0adff4d2f-f2ac-4ffb-8e43-046a46315513.jpg 0838e174b-9449-4c64-b464-327e40c04803.jpg`, "Version Grand Avenue Pro");

const GRAND_AVENUE_PLUS = jmcg(`1c493aff2-6c64-4264-a98e-8d7ccc2020f0.png v08453f8d-934d-4c56-ac1e-4281a1cbada7.mp4 040ac0901-7ae4-4190-984e-9b44fd1c51e8.jpg 0c8b0514a-3113-4c6a-82d5-09c04dae3bae.png 00b6c7e50-840e-4f47-81fc-2bf7c4011dd1.png 09b650828-f7fd-47a0-9337-1b29ee222521.png 0c9c41e59-d6d2-41e0-81d5-c6b74f6b1f52.jpg 02ae4fb10-8429-4681-a89d-dbd4fcc24226.jpg 00f4fa224-7a93-47e4-aeab-8b33389ee1a1.png 0775a7d9e-d211-42d2-991a-26eeeef24113.jpg 03f896fa1-bd5b-46e4-828a-818fcd045b3e.png 0d457c301-d4e8-419a-bb52-a43bfbdb8e87.jpg 068410c89-72cf-411b-b028-cb6dabb9c2a2.jpg 052103939-9a71-4652-9d0a-bbea1f5624a4.png 061997ed7-a584-483d-a059-d676d899931c.png 0a8c3d4c1-9fb1-435c-a748-50982bc5b80c.png 05caaaa01-4920-473b-a543-7e072e55d705.png 0fd5f1ae3-f5cf-438f-a706-7a5cb5858a4e.png 027787aae-9b20-4d61-8593-ed1692769c3d.png 0f36fb3f3-46b7-4bd1-9650-1ead2a4830c7.jpg`, "Version Grand Avenue Plus");

const TOURING = jmcg(`vbe901a96-8432-4676-8e4d-8815c587b43a.mp4 037bf0533-4710-4aa6-9885-b8683a408a11.png 074f73c08-1601-4607-be85-bb34ce0823e8.png 0516ff7d1-df02-439e-8be3-d099e2e5a959.png 0bc7990be-e1f6-4029-9bc6-502a6161569a.png 0dabb7411-257b-4829-bba9-9f2fd7b99908.jpg 0091cd3d9-b62b-4157-ae8c-be07e3566e51.png 024e3239c-3bb0-431e-a7e9-cd5a2b05c1be.png 00db4497e-dc9e-4f4b-b936-5beb4e518510.png 0df91a57e-bfcf-4e38-9548-692374541375.jpg 064c516fe-5665-4b5d-887d-c16f5b4ea77f.png 002718d39-0c50-4530-b8df-1b63ba45e2d8.png 0c74492ae-074f-4a9a-ad56-1edcd2a5c585.png 0b07b8467-3fcf-45f8-b7ef-87c3cb146311.png 037db8c30-1d94-4aaa-9f10-7a4610bee287.png 0090a3a6e-52bc-45c9-9b80-19bb91749022.png 06668e0d7-71a1-48c3-876f-1a9636f7ee60.png`, "Photos officielles");

const CARRYING = jmcg(`05b59267f-e369-4a60-a561-c18da217437b.png 093bba167-c89b-4f20-82a0-9d66eab6129b.png 024c00640-a068-4a97-955f-d5612c987ca3.png 063408106-a934-496c-827e-dafcb91c1008.png 00d22a492-e00d-4973-8066-ed247f0f9608.png 0c6d87d19-253d-4a6a-96a5-3b2408dbfd09.png 0290030d7-1754-44e8-a93d-12facbe8e324.png 093b36d84-3666-4767-91b7-a0909eee84be.jpg 0f6af3d6b-2cf2-4c54-b955-e8ed4939c7b8.jpg 0690229ac-fb4a-43d8-8967-fdc2870d88d6.jpg 0cd7ba7e1-5f22-44b1-ab85-5e8ce5869e15.jpg 038a18ef9-ec70-46f7-9d3a-ad31ecd20963.jpg 0a57fd065-31c0-4abd-815d-6632752401b3.jpg 09514fe92-5a6d-47aa-b293-472ad3a1c1f9.jpg`, "Photos officielles");

const PT = "https://paultan.org/image/2021/10/JMC_Vigus_Pro_Malaysia_";
const intNums = [...range(1, 9, ""), ...range(12, 27, ""), ...range(29, 39, "")];
const VIGUS_PRO = {
  images: [
    ...range(1, 39, "").map((n) => ({ url: `${PT}Ext-${n}_BM.jpg`, category: "Extérieur" })),
    ...intNums.map((n) => ({ url: `${PT}Int-${n}_BM.jpg`, category: "Intérieur" })),
  ],
  videos: [],
};

const G = "https://www.jmcg-global.com/products_details/";

export default [
  {
    id: "jmc-vigus-plus", brand: "JMC", name: "JMC Vigus Plus", priority: true,
    source: G + "VIGUS_PLUS.html", ...VIGUS_PLUS,
  },
  {
    id: "jmc-vigus-pro", brand: "JMC", name: "JMC Vigus Pro",
    note: "Photos du lancement officiel en Malaisie (galerie presse paultan.org).",
    source: "https://paultan.org/2021/10/13/jmc-vigus-pro-4x4-dilancarkan-di-malaysia/", ...VIGUS_PRO,
  },
  {
    id: "jmc-grand-avenue", brand: "JMC", name: "JMC Grand Avenue (Dadao)", priority: true,
    note: "Inclut aussi les versions Grand Avenue Pro et Grand Avenue Plus.",
    source: G + "new_grand_avenue.html", ...merge(GRAND_AVENUE, GRAND_AVENUE_PRO, GRAND_AVENUE_PLUS),
  },
  {
    id: "jmc-baodian", brand: "JMC", name: "JMC Baodian",
    note: "La génération actuelle du Baodian (Baodian III, depuis 2025) est vendue à l'export sous le nom « All New Vigus ».",
    source: G + "VIGUS.html", ...VIGUS,
  },
  {
    id: "jmc-touring", brand: "JMC", name: "JMC Touring",
    source: G + "new_touring.html", ...TOURING,
  },
  {
    id: "jmc-carrying", brand: "JMC", name: "JMC Carrying",
    note: "Modèle actuel : All New Carrying Plus.",
    source: G + "6.html", ...CARRYING,
  },
];
