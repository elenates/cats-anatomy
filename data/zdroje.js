/*
 * O aplikaci / Zdroje (M8): what the app is, where every picture comes from (with author, licence and
 * changes), which sources the texts were checked against, privacy, and the code licence.
 * images: one group per source; files = the image files of the group (tests/test_o_aplikaci.py checks that
 * every file in images/ is listed here and in sources/image-licenses.md).
 * Czech text: to proofread.
 */
window.ATLAS_DATA = window.ATLAS_DATA || {};

window.ATLAS_DATA.zdroje = {
  title: "O aplikaci a zdrojích",
  link: "O aplikaci a zdrojích",
  intro: "Kočičí tělo pod lupou je atlas kočičí anatomie pro děti. Ukazuje kostru, vnější stavbu těla, vnitřní orgány, svaly a smysly kočky.",

  imagesHeading: "Obrázky",
  images: [
    {
      heading: "Kresby z knihy Anatomy of the Cat (1901)",
      parts: [{ text: "Autoři knihy: Jacob Reighard a Herbert Spencer Jennings. Kresby: Louise Burridge Jennings. Kniha vyšla v roce 1901 v New Yorku." }],
      licence: [{ text: "Licence: volné dílo. Doba ochrany autorských práv již uplynula, obrázky tedy může používat kdokoli." }],
      source: [{ text: "Zdroje: " }, { text: "Project Gutenberg", href: "https://www.gutenberg.org/ebooks/58394" },
               { text: "; pro obrázky smyslů také rozsáhlejší sken knihy z " }, { text: "Internet Archive", href: "https://archive.org/details/anatomyofcat00reig" }, { text: "." }],
      changes: [{ text: "Úpravy: převedeny do černobílé podoby, vyčištěny a některé oříznuty. Písmena původních popisků jsme ponechali." }],
      figures: [
        { no: "1", cs: "Kostra", file: "images/kostra/skeleton.webp" },
        { no: "40", cs: "Lebka", file: "images/kostra/skull.webp" },
        { no: "47", cs: "Kost pažní", file: "images/kostra/humerus.webp" },
        { no: "49", cs: "Kost vřetenní a kost loketní", file: "images/kostra/radius-ulna.webp" },
        { no: "51", cs: "Kosti přední tlapky", file: "images/kostra/forepaw.webp" },
        { no: "55", cs: "Pánevní kost", file: "images/kostra/pelvis.webp" },
        { no: "56", cs: "Kost stehenní", file: "images/kostra/femur.webp" },
        { no: "57", cs: "Kost holenní a kost lýtková", file: "images/kostra/tibia-fibula.webp" },
        { no: "58", cs: "Kosti zadní tlapky", file: "images/kostra/hindpaw.webp" },
        { no: "68", cs: "Svaly pod kůží", file: "images/svaly/muscles-superficial.webp" },
        { no: "73", cs: "Hlubší svaly", file: "images/svaly/muscles-deep.webp" },
        { no: "90", cs: "Svaly zadní nohy", file: "images/svaly/muscles-hindleg.webp" },
        { no: "95", cs: "Jazyk", file: "images/smysly/tongue.webp" },
        { no: "97", cs: "Žaludek", file: "images/organy/stomach.webp" },
        { no: "102", cs: "Slinivka břišní a slezina", file: "images/organy/pancreas-spleen.webp" },
        { no: "106", cs: "Průdušky a plíce", file: "images/organy/lungs.webp" },
        { no: "108", cs: "Ledvina", file: "images/organy/kidney.webp" },
        { no: "109", cs: "Ledvina v řezu", file: "images/organy/kidney-section.webp" },
        { no: "111", cs: "Pohlavní orgány kocoura", file: "images/organy/repro-male.webp" },
        { no: "112", cs: "Pohlavní a močové orgány kočky", file: "images/organy/repro-female.webp" },
        { no: "115", cs: "Srdce", file: "images/organy/heart.webp" },
        { no: "117", cs: "Srdce s otevřenou pravou komorou", file: "images/organy/heart-open.webp" },
        { no: "137", cs: "Mozek", file: "images/organy/brain.webp" },
        { no: "165", cs: "Třetí víčko", file: "images/smysly/third-eyelid.webp" },
        { no: "167", cs: "Oko v řezu", file: "images/smysly/eye.webp" },
        { no: "170", cs: "Bubínek a sluchové kůstky", file: "images/smysly/eardrum.webp" },
        { no: "173", cs: "Vnitřní ucho", file: "images/smysly/inner-ear.webp" },
        { cs: "Svaly upravené podle fotografie kočky (Kočičí rentgen, podle obrázku 68)", file: "images/rentgen/layer-svaly.webp" }
      ]
    },
    {
      heading: "Fotka kočky na sněhu (Vnější stavba těla)",
      parts: [{ text: "Autor: Von.grzanka, " }, { text: "Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Felis_catus-cat_on_snow.jpg" }, { text: "." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 3.0", href: "https://creativecommons.org/licenses/by-sa/3.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: obrázek zmenšen." }],
      figures: [{ cs: "Kočka na sněhu", file: "images/vnejsi/cat-side.webp" }]
    },
    {
      heading: "Fotka kočky z boku (Kočičí rentgen)",
      parts: [{ text: "Autor původní fotografie: Bhaskaranaidu. Pozadí odstranil YukiKoKo. Zdroj: " }, { text: "Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Black_mackerel_tabby_DSH_(no_background).jpg" }, { text: "." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 3.0", href: "https://creativecommons.org/licenses/by-sa/3.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: obrázek oříznut." }],
      figures: [{ cs: "Kočka z boku", file: "images/rentgen/cat-photo.webp" }, { cs: "Kočka jako rentgenový snímek", file: "images/rentgen/xray-base.webp" }]
    },
    {
      heading: [{ text: "Kočka a její kostra z knihy " }, { text: "Anatomie descriptive et comparative du chat", em: true }, { text: " (1845)" }],
      parts: [{ text: "Autor: Hercule Straus-Durkheim. Zdroj: " }, { text: "Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Anatomie_descriptive_et_comparative_du_chat_(1845)_Pl-XI.jpg" }, { text: ". Na tabuli I je kočka divoká." }],
      licence: [{ text: "Licence: volné dílo." }],
      changes: [{ text: "Úpravy: kostru z tabule XI jsme upravili tak, aby vypadala jako rentgenový snímek. Pro použití pod lupou jsme ji také trochu posunuli, aby odpovídala poloze kočky z tabule I." }],
      figures: [{ cs: "Kočka divoká (tabule I)", file: "images/rentgen/1845/kocka.webp" }, { cs: "Kostra kočky (tabule XI)", file: "images/rentgen/1845/kostra.webp" },
        { cs: "Kostra z tabule XI jako rentgenový snímek (Kočičí rentgen)", file: "images/rentgen/1845/kostra-rentgen.webp" },
        { cs: "Kostra z tabule XI posunutá podle kočky z tabule I (Kočičí rentgen)", file: "images/rentgen/1845/kostra-na-kocce.webp" }]
    },
    {
      heading: "Rentgen: přední část těla (Kočičí rentgen)",
      parts: [{ text: "Autor: AurelioAHeckert. Zdroj: " }, { text: "Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Radiografia-lateral-gato.jpg" }, { text: "." }],
      licence: [{ text: "Licence: volné dílo." }],
      changes: [{ text: "Úpravy: obrázek zmenšen." }],
      figures: [{ cs: "Rentgen: přední část těla", file: "images/rentgen/skutecny/predni-cast.webp" }]
    },
    {
      heading: "Rentgen: zadní část těla (Kočičí rentgen)",
      parts: [{ text: "Autor: Kalumet. Zdroj: " }, { text: "Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Roentgen_Katze_CNI_LL_nativ.jpg" }, { text: "." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: "." }],
      changes: [{ text: "Úpravy: obrázek zmenšen." }],
      figures: [{ cs: "Rentgen: zadní část těla", file: "images/rentgen/skutecny/zadni-cast.webp" }]
    },
    {
      heading: "Rentgen: březí kočka (Kočičí rentgen)",
      parts: [{ text: "Autor: Santamarcanda. Zdroj: " }, { text: "Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Radiography_of_a_pregnant_cat.jpg" }, { text: "." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: "." }],
      changes: [{ text: "Úpravy: obrázek zmenšen." }],
      figures: [{ cs: "Rentgen: březí kočka", file: "images/rentgen/skutecny/brezi-kocka.webp" }]
    },
    {
      heading: "Rentgen: mikročip (Kočičí rentgen)",
      parts: [{ text: "Autor: Joelmills. Zdroj: " }, { text: "Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Feline_identifying_microchip.JPG" }, { text: "." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 3.0", href: "https://creativecommons.org/licenses/by-sa/3.0/" }, { text: "." }],
      changes: [{ text: "Úpravy: obrázek zmenšen." }],
      figures: [{ cs: "Rentgen: mikročip", file: "images/rentgen/skutecny/mikrocip.webp" }]
    },
    {
      heading: "Rentgen: spolknutá jehla (Kočičí rentgen)",
      parts: [{ text: "Autor: Joel Mills. Zdroj: " }, { text: "Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:X-ray_Needle_swallowed_by_cat.JPG" }, { text: "." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 3.0", href: "https://creativecommons.org/licenses/by-sa/3.0/" }, { text: "." }],
      changes: [{ text: "Úpravy: obrázek zmenšen." }],
      figures: [{ cs: "Rentgen: spolknutá jehla", file: "images/rentgen/skutecny/jehla.webp" }]
    },
    {
      heading: "Rentgen: prsty navíc (Kočičí rentgen)",
      parts: [{ text: "Autor: Sharon Otten-Boult. Zdroj: " }, { text: "Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Pr%C3%A4axiale_Polydaktylie_Maine_Coon_Katze-2.jpg" }, { text: "." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 3.0", href: "https://creativecommons.org/licenses/by-sa/3.0/" }, { text: "." }],
      changes: [{ text: "Úpravy: žádné, pouze převedeno do jiného formátu." }],
      figures: [{ cs: "Rentgen: prsty navíc", file: "images/rentgen/skutecny/prsty-navic.webp" }]
    },
    {
      heading: "Rentgen: kontrastní látka v žaludku (Kočičí rentgen)",
      parts: [{ text: "Autor: ArtBrom. Zdroj: " }, { text: "Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Gizmo_X-Ray_3.jpg" }, { text: "." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 2.0", href: "https://creativecommons.org/licenses/by-sa/2.0/" }, { text: "." }],
      changes: [{ text: "Úpravy: žádné, pouze převedeno do jiného formátu." }],
      figures: [{ cs: "Rentgen: kontrastní látka v žaludku", file: "images/rentgen/skutecny/kontrastni-latka.webp" }]
    },
    {
      heading: "Rentgen: zlomená pánev (Kočičí rentgen)",
      parts: [{ text: "Autor: Poowang. Zdroj: " }, { text: "Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Pelvic_fracture_in_cat.jpg" }, { text: "." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: "." }],
      changes: [{ text: "Úpravy: žádné, pouze převedeno do jiného formátu." }],
      figures: [{ cs: "Rentgen: zlomená pánev", file: "images/rentgen/skutecny/zlomena-panev.webp" }]
    },
    {
      heading: "Rentgen: močové kameny (Kočičí rentgen)",
      parts: [{ text: "Autor: Xlnt84. Zdroj: " }, { text: "Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Diagnoz.JPG" }, { text: "." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 3.0", href: "https://creativecommons.org/licenses/by-sa/3.0/" }, { text: "." }],
      changes: [{ text: "Úpravy: žádné, pouze převedeno do jiného formátu." }],
      figures: [{ cs: "Rentgen: močové kameny", file: "images/rentgen/skutecny/mocove-kameny.webp" }]
    },
    {
      heading: "Rentgen: kolíček v koleni (Kočičí rentgen)",
      parts: [{ text: "Autor: Jonathanischoice. Zdroj: " }, { text: "Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Feline_Grade_3_LP_RH_X-Ray.jpg" }, { text: "." }],
      licence: [{ text: "Licence: " }, { text: "CC0", href: "https://creativecommons.org/publicdomain/zero/1.0/" }, { text: "." }],
      changes: [{ text: "Úpravy: žádné, pouze převedeno do jiného formátu." }],
      figures: [{ cs: "Rentgen: kolíček v koleni", file: "images/rentgen/skutecny/kolicek-v-koleni.webp" }]
    },
    {
      heading: "CT snímky kočky plemene munchkin (Kočičí rentgen)",
      parts: [{ text: "Autoři: Struck, Braun, Detering a další (BMC Genetics, 2020). Zdroj: " }, { text: "Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Munchkin_cat_x-ray.webp" }, { text: "." }],
      licence: [{ text: "Licence: " }, { text: "CC BY 4.0", href: "https://creativecommons.org/licenses/by/4.0/" }, { text: "." }],
      changes: [{ text: "Úpravy: žádné, pouze převedeno do jiného formátu." }],
      figures: [{ cs: "CT snímky kočky plemene munchkin", file: "images/rentgen/skutecny/munchkin.webp" }]
    },
    {
      heading: "Kresba vnitřních orgánů (Vnitřní orgány, Tělesné soustavy)",
      parts: [{ text: "Autoři: Persian Poet Gal, Surachit, Whidou, RuM a další, " }, { text: "Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:Scheme_cat_anatomy.svg" }, { text: "." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 3.0", href: "https://creativecommons.org/licenses/by-sa/3.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: odstraněny popisky, obrázek oříznut a zmenšen." }],
      figures: [{ cs: "Vnitřní orgány kočky", file: "images/organy/organs-side.webp" }, { cs: "Vnitřní orgány upravené podle fotografie kočky (Kočičí rentgen)", file: "images/rentgen/layer-organy.webp" }]
    },
    {
      heading: [{ text: "Kostry člověka a tygra z díla " }, { text: "A Comparative Anatomical Exposition of the Structure of the Human Body with that of a Tiger and a Common Fowl", em: true }, { text: " (1795–1806)" }],
      parts: [{ text: "Autor: George Stubbs. Kresby jsou ve sbírce Yale Center for British Art. Zdroj: " }, { text: "Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:George_Stubbs_-_A_Comparative_Anatomical_Exposition_of_the_Structure_of_the_Human_Body_with_that_of_a_Tiger_and_a_Co..._-_Google_Art_Project_(2351546).jpg" }, { text: "." }],
      licence: [{ text: "Licence: volné dílo." }],
      changes: [{ text: "Úpravy: obrázky převedeny do černobílé podoby, papír vybělen, obrázky oříznuty a zmenšeny." }],
      figures: [{ cs: "Kostra člověka na všech čtyřech", file: "images/clovek/kostra-na-ctyrech.webp" }, { cs: "Kostra člověka zepředu", file: "images/clovek/kostra-zepredu.webp" },
        { cs: "Kostra člověka z boku", file: "images/clovek/kostra-zboku.webp" }, { cs: "Kostra člověka zezadu", file: "images/clovek/kostra-zezadu.webp" },
        { cs: "Kostra tygra", file: "images/clovek/tygr-kostra.webp" }, { cs: "Tygr stojící jako člověk", file: "images/clovek/tygr-stoji.webp" }]
    },
    {
      heading: "Kresba vnitřních orgánů člověka (Kočka a člověk)",
      parts: [{ text: "Autor: Madhero88. Použité části pocházejí od LadyofHats, ZooFari, Piom, Patrick.lynch a Mikaela Häggströma. Zdroj: " }, { text: "Wikimedia Commons", href: "https://commons.wikimedia.org/wiki/File:SVG_Human_With_All_Organs.svg" }, { text: "." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 3.0", href: "https://creativecommons.org/licenses/by-sa/3.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: obrázek oříznut a zmenšen." }],
      figures: [{ cs: "Vnitřní orgány člověka", file: "images/clovek/organy.webp" }]
    },
    {
      heading: "Kresby rozmnožovacích orgánů člověka (Kočka a člověk)",
      parts: [{ text: "Autoři: " }, { text: "T. Kebert", href: "https://commons.wikimedia.org/wiki/File:Male_reproductive_lateral_without_labels.svg" }, { text: " (mužská kresba) a " }, { text: "RWhitwam", href: "https://commons.wikimedia.org/wiki/File:Female_reproductive_system_lateral_unlabeled.svg" }, { text: " (ženská kresba). Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naše upravené verze sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: z kresby muže jsme použili jen levou část a z kresby ženy odstranili písmena popisků. Obě kresby jsme ořízli." }],
      figures: [{ cs: "Rozmnožovací orgány muže", file: "images/clovek/rozmnozovaci-muz.webp" }, { cs: "Rozmnožovací orgány ženy", file: "images/clovek/rozmnozovaci-zena.webp" }]
    },
    {
      heading: "Rentgen zubů (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Corak80", href: "https://commons.wikimedia.org/wiki/File:Feline_tooth_resorption_-_dental_radiograph_of_the_left_mandibular_third_premolar_(307).png" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: převedeno do formátu WebP." }],
      figures: [{ cs: "Rentgen zubů kočky", file: "images/veterina/zub-resorpce.webp" }]
    },
    {
      heading: "Pacient Mourek (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Wutsje", href: "https://commons.wikimedia.org/wiki/File:20210420_Ollie_Viaductstraat_Groningen_NL.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Mourek", file: "images/veterina/pacienti/mourek.webp" }, { cs: "Pacient Mourek na stole", file: "images/veterina/vyrezy/mourek.webp" }]
    },
    {
      heading: "Pacient Micka (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Jeanne Griffin", href: "https://commons.wikimedia.org/wiki/File:Female_Calico_cat_18-9-22.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Micka", file: "images/veterina/pacienti/micka.webp" }, { cs: "Pacient Micka na stole", file: "images/veterina/vyrezy/micka.webp" }]
    },
    {
      heading: "Pacient Tygr (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Johann Jaritz", href: "https://commons.wikimedia.org/wiki/File:Tabby-cat_brown_our_new_pet_30062015_5044.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 3.0 AT", href: "https://creativecommons.org/licenses/by-sa/3.0/at/deed.en" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Tygr", file: "images/veterina/pacienti/tygr.webp" }, { cs: "Pacient Tygr na stole", file: "images/veterina/vyrezy/tygr.webp" }]
    },
    {
      heading: "Pacient Bella (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Nithisha Nantha Kumar", href: "https://commons.wikimedia.org/wiki/File:Curious_cat_walking_on_sand.png" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Bella", file: "images/veterina/pacienti/bella.webp" }, { cs: "Pacient Bella na stole", file: "images/veterina/vyrezy/bella.webp" }]
    },
    {
      heading: "Pacient Šmudla (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Dcoetzee", href: "https://commons.wikimedia.org/wiki/File:Tabby_kitten_sitting.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: volné dílo." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Šmudla", file: "images/veterina/pacienti/smudla.webp" }, { cs: "Pacient Šmudla na stole", file: "images/veterina/vyrezy/smudla.webp" }]
    },
    {
      heading: "Pacient Rambo (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Hisashi z Japonska", href: "https://commons.wikimedia.org/wiki/File:Dark_mackerel_tabby_cat_in_a_park-Hisashi-02.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 2.0", href: "https://creativecommons.org/licenses/by-sa/2.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Rambo", file: "images/veterina/pacienti/rambo.webp" }, { cs: "Pacient Rambo na stole", file: "images/veterina/vyrezy/rambo.webp" }]
    },
    {
      heading: "Pacient Pírko (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Alvesgaspar (Joaquim Alves Gaspar)", href: "https://commons.wikimedia.org/wiki/File:Kali_April_2016-5.JPG" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Pírko", file: "images/veterina/pacienti/pirko.webp" }, { cs: "Pacient Pírko na stole", file: "images/veterina/vyrezy/pirko.webp" }]
    },
    {
      heading: "Pacient Lízinka (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Petro Stelte", href: "https://commons.wikimedia.org/wiki/File:Black-White-Cat-Sitia-Crete-Greece.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Lízinka", file: "images/veterina/pacienti/lizinka.webp" }, { cs: "Pacient Lízinka na stole", file: "images/veterina/vyrezy/lizinka.webp" }]
    },
    {
      heading: "Pacient Kulička (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Marie-Lan Nguyen", href: "https://commons.wikimedia.org/wiki/File:Golden_tabby_and_white_kitten_n01.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY 2.5", href: "https://creativecommons.org/licenses/by/2.5/" }, { text: "." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Kulička", file: "images/veterina/pacienti/kulicka.webp" }, { cs: "Pacient Kulička na stole", file: "images/veterina/vyrezy/kulicka.webp" }]
    },
    {
      heading: "Pacient Ferda (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Alvesgaspar (Joaquim Alves Gaspar)", href: "https://commons.wikimedia.org/wiki/File:Cat_December_2005-1.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 3.0", href: "https://creativecommons.org/licenses/by-sa/3.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Ferda", file: "images/veterina/pacienti/ferda.webp" }, { cs: "Pacient Ferda na stole", file: "images/veterina/vyrezy/ferda.webp" }]
    },
    {
      heading: "Pacient Čiperka (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Felinlove", href: "https://commons.wikimedia.org/wiki/File:Oriental_Shorthair_kitten_chocolate_spotted_tabby.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Čiperka", file: "images/veterina/pacienti/ciperka.webp" }, { cs: "Pacient Čiperka na stole", file: "images/veterina/vyrezy/ciperka.webp" }]
    },
    {
      heading: "Pacient Rozárka (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Grendelkhan", href: "https://commons.wikimedia.org/wiki/File:Stray_seal_point_tomcat_in_Pattaya.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 3.0", href: "https://creativecommons.org/licenses/by-sa/3.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Rozárka", file: "images/veterina/pacienti/rozarka.webp" }, { cs: "Pacient Rozárka na stole", file: "images/veterina/vyrezy/rozarka.webp" }]
    },
    {
      heading: "Pacient Stařenka (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Nick.mon", href: "https://commons.wikimedia.org/wiki/File:European_Cat_9_years_old.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Stařenka", file: "images/veterina/pacienti/starenka.webp" }, { cs: "Pacient Stařenka na stole", file: "images/veterina/vyrezy/starenka.webp" }]
    },
    {
      heading: "Pacient Brumla (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Desaix83, podle fotografie Heikki Siltaly", href: "https://commons.wikimedia.org/wiki/File:British_Shorthair_Fond_Blanc.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY 3.0", href: "https://creativecommons.org/licenses/by/3.0/" }, { text: "." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Brumla", file: "images/veterina/pacienti/brumla.webp" }, { cs: "Pacient Brumla na stole", file: "images/veterina/vyrezy/brumla.webp" }]
    },
    {
      heading: "Pacient Pepina (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Dietmar Rabich", href: "https://commons.wikimedia.org/wiki/File:Clovelly_(Devon,_UK),_Katze_--_2013_--_1337.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Pepina", file: "images/veterina/pacienti/pepina.webp" }, { cs: "Pacient Pepina na stole", file: "images/veterina/vyrezy/pepina.webp" }]
    },
    {
      heading: "Pacient Zrzek (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Arthur Kerensa", href: "https://commons.wikimedia.org/wiki/File:Ginger_cat_in_cornwall_(2015;_cropped_2025).jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Zrzek", file: "images/veterina/pacienti/zrzek.webp" }, { cs: "Pacient Zrzek na stole", file: "images/veterina/vyrezy/zrzek.webp" }]
    },
    {
      heading: "Pacient Bára (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "W.carter", href: "https://commons.wikimedia.org/wiki/File:Young_tabby_cat_keeping_watch.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC0", href: "https://creativecommons.org/publicdomain/zero/1.0/" }, { text: "." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Bára", file: "images/veterina/pacienti/bara.webp" }, { cs: "Pacient Bára na stole", file: "images/veterina/vyrezy/bara.webp" }]
    },
    {
      heading: "Pacient Fifinka (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Reba Spike", href: "https://commons.wikimedia.org/wiki/File:Park_Kitten_(50131330811).jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY 2.0", href: "https://creativecommons.org/licenses/by/2.0/" }, { text: "." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Fifinka", file: "images/veterina/pacienti/fifinka.webp" }, { cs: "Pacient Fifinka na stole", file: "images/veterina/vyrezy/fifinka.webp" }]
    },
    {
      heading: "Pacient Felix (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Kızıl", href: "https://commons.wikimedia.org/wiki/File:Blue_and_white_tabby_cat%E2%80%93IMG_6442_06.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Felix", file: "images/veterina/pacienti/felix.webp" }, { cs: "Pacient Felix na stole", file: "images/veterina/vyrezy/felix.webp" }]
    },
    {
      heading: "Pacient Liduška (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Kadı", href: "https://commons.wikimedia.org/wiki/File:Cat_in_Fatih,_Istanbul.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY 4.0", href: "https://creativecommons.org/licenses/by/4.0/" }, { text: "." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Liduška", file: "images/veterina/pacienti/liduska.webp" }, { cs: "Pacient Liduška na stole", file: "images/veterina/vyrezy/liduska.webp" }]
    },
    {
      heading: "Pacient Pusinka (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "allen watkin z Londýna", href: "https://commons.wikimedia.org/wiki/File:Watkin_Fat_Cat_(506301604).jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 2.0", href: "https://creativecommons.org/licenses/by-sa/2.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Pusinka", file: "images/veterina/pacienti/pusinka.webp" }, { cs: "Pacient Pusinka na stole", file: "images/veterina/vyrezy/pusinka.webp" }]
    },
    {
      heading: "Pacient Bonifác (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Jeanne Griffin", href: "https://commons.wikimedia.org/wiki/File:Ricky_orange_cat_in_Sicily_2025.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Bonifác", file: "images/veterina/pacienti/bonifac.webp" }, { cs: "Pacient Bonifác na stole", file: "images/veterina/vyrezy/bonifac.webp" }]
    },
    {
      heading: "Pacient Macek (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Petra Spiess", href: "https://commons.wikimedia.org/wiki/File:Obese_Bengal_cat.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY 2.0", href: "https://creativecommons.org/licenses/by/2.0/" }, { text: "." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Macek", file: "images/veterina/pacienti/macek.webp" }, { cs: "Pacient Macek na stole", file: "images/veterina/vyrezy/macek.webp" }]
    },
    {
      heading: "Pacient Bobeš (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Friedrich Haag", href: "https://commons.wikimedia.org/wiki/File:Heimtier_003_2016_11_27.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Bobeš", file: "images/veterina/pacienti/bobes.webp" }, { cs: "Pacient Bobeš na stole", file: "images/veterina/vyrezy/bobes.webp" }]
    },
    {
      heading: "Pacient Sněhurka (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "KKPCW", href: "https://commons.wikimedia.org/wiki/File:Odd-eyed_White_cat_walking_-_1.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Sněhurka", file: "images/veterina/pacienti/snehurka.webp" }, { cs: "Pacient Sněhurka na stole", file: "images/veterina/vyrezy/snehurka.webp" }]
    },
    {
      heading: "Pacient Mates (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Found Animals Foundation z Los Angeles", href: "https://commons.wikimedia.org/wiki/File:Sitting_Orange_Cat_(8557041673).jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 2.0", href: "https://creativecommons.org/licenses/by-sa/2.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Mates", file: "images/veterina/pacienti/mates.webp" }, { cs: "Pacient Mates na stole", file: "images/veterina/vyrezy/mates.webp" }]
    },
    {
      heading: "Pacient Perla (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Victor Vizu", href: "https://commons.wikimedia.org/wiki/File:May_cat.JPG" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 3.0", href: "https://creativecommons.org/licenses/by-sa/3.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Perla", file: "images/veterina/pacienti/perla.webp" }, { cs: "Pacient Perla na stole", file: "images/veterina/vyrezy/perla.webp" }]
    },
    {
      heading: "Pacient Rarášek (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Jakub Hałun", href: "https://commons.wikimedia.org/wiki/File:Kot_na_ulicy_Obozowej_w_Krakowie,_20220214_1200_4283.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Rarášek", file: "images/veterina/pacienti/rarasek.webp" }, { cs: "Pacient Rarášek na stole", file: "images/veterina/vyrezy/rarasek.webp" }]
    },
    {
      heading: "Pacient Bertík (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Panini!", href: "https://commons.wikimedia.org/wiki/File:Fat_Brown_Tabby_Cat.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC0", href: "https://creativecommons.org/publicdomain/zero/1.0/" }, { text: "." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Bertík", file: "images/veterina/pacienti/bertik.webp" }, { cs: "Pacient Bertík na stole", file: "images/veterina/vyrezy/bertik.webp" }]
    },
    {
      heading: "Pacient Mína (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Cdhowe (anglická Wikipedie)", href: "https://commons.wikimedia.org/wiki/File:Blue_spotted_tabby_and_white_stray_Cat_2.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY 3.0", href: "https://creativecommons.org/licenses/by/3.0/" }, { text: "." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Mína", file: "images/veterina/pacienti/mina.webp" }, { cs: "Pacient Mína na stole", file: "images/veterina/vyrezy/mina.webp" }]
    },
    {
      heading: "Pacient Kryštof (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Kızıl", href: "https://commons.wikimedia.org/wiki/File:Blue_and_white_tabby_cat%E2%80%93IMG_6442_02.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Kryštof", file: "images/veterina/pacienti/krystof.webp" }, { cs: "Pacient Kryštof na stole", file: "images/veterina/vyrezy/krystof.webp" }]
    },
    {
      heading: "Dárky do čekárny (Na veterině)",
      parts: [{ text: "Autor: projekt Kočičí tělo pod lupou. Vlastní kresby nakreslené přímo pro tuto aplikaci." }],
      licence: [{ text: "Licence: MIT, stejně jako kód aplikace." }],
      changes: [{ text: "Úpravy: žádné, jde o původní kresby." }],
      figures: [{ cs: "Míček", file: "images/veterina/darky/micek.svg" }, { cs: "Plyšová myška", file: "images/veterina/darky/mys.svg" }, { cs: "Polštářek", file: "images/veterina/darky/polstarek.svg" }, { cs: "Škrabadlo", file: "images/veterina/darky/skrabadlo.svg" }, { cs: "Plyšová rybička", file: "images/veterina/darky/rybicka.svg" }, { cs: "Tunel", file: "images/veterina/darky/tunel.svg" }, { cs: "Pelíšek", file: "images/veterina/darky/pelisek.svg" }, { cs: "Kočičí tráva", file: "images/veterina/darky/trava.svg" }, { cs: "Obrázek od dětí", file: "images/veterina/darky/obrazek.svg" }, { cs: "Plyšový tygřík", file: "images/veterina/darky/tygrik.svg" }]
    },
    {
      heading: "Ikony nástrojů (Na veterině)",
      parts: [{ text: "Autor: projekt Kočičí tělo pod lupou. Vlastní kresby nakreslené přímo pro tuto aplikaci." }],
      licence: [{ text: "Licence: MIT, stejně jako kód aplikace." }],
      changes: [{ text: "Úpravy: žádné, jde o původní kresby." }],
      figures: [{ cs: "Barvivo do oka a modré světlo", file: "images/veterina/nastroje/barvivo-oko.svg" }, { cs: "Speciální krmení", file: "images/veterina/nastroje/dieta.svg" }, { cs: "Hřeben", file: "images/veterina/nastroje/hrebinek.svg" }, { cs: "Inhalátor s maskou", file: "images/veterina/nastroje/inhalator.svg" }, { cs: "Injekce", file: "images/veterina/nastroje/injekce.svg" }, { cs: "Kapky", file: "images/veterina/nastroje/kapky.svg" }, { cs: "Krevní test", file: "images/veterina/nastroje/krevni-test.svg" }, { cs: "Léky", file: "images/veterina/nastroje/leky.svg" }, { cs: "Prohlédnout kočku", file: "images/veterina/nastroje/lupa.svg" }, { cs: "Mikroskop", file: "images/veterina/nastroje/mikroskop.svg" }, { cs: "Nůžky na drápky", file: "images/veterina/nastroje/nuzky-drapy.svg" }, { cs: "Obvaz", file: "images/veterina/nastroje/obvaz.svg" }, { cs: "Očkovací průkaz", file: "images/veterina/nastroje/ockovaci-prukaz.svg" }, { cs: "Operace", file: "images/veterina/nastroje/operace.svg" }, { cs: "Otoskop se světýlkem", file: "images/veterina/nastroje/otoskop.svg" }, { cs: "Pinzeta", file: "images/veterina/nastroje/pinzeta.svg" }, { cs: "Prohmatat bříško", file: "images/veterina/nastroje/prohmatat.svg" }, { cs: "Rentgen", file: "images/veterina/nastroje/rentgen.svg" }, { cs: "Stetoskop", file: "images/veterina/nastroje/stetoskop.svg" }, { cs: "Teploměr", file: "images/veterina/nastroje/teplomer.svg" }, { cs: "Vyšetření moči", file: "images/veterina/nastroje/test-moci.svg" }, { cs: "Ultrazvuk", file: "images/veterina/nastroje/ultrazvuk.svg" }, { cs: "UV lampa", file: "images/veterina/nastroje/uv-lampa.svg" }, { cs: "Váha", file: "images/veterina/nastroje/vaha.svg" }, { cs: "Cévka", file: "images/veterina/nastroje/cevka.svg" }, { cs: "Endoskop", file: "images/veterina/nastroje/endoskop.svg" }, { cs: "Infuze", file: "images/veterina/nastroje/infuze.svg" }, { cs: "Strojek na srst", file: "images/veterina/nastroje/strojek.svg" }, { cs: "Tekoucí voda", file: "images/veterina/nastroje/voda.svg" }, { cs: "Ošetření zubů", file: "images/veterina/nastroje/zuby.svg" }, { cs: "Mikročip", file: "images/veterina/nastroje/mikrocip.svg" }, { cs: "Antibiotika", file: "images/veterina/nastroje/lek-antibiotika.svg" }, { cs: "Lék proti bolesti", file: "images/veterina/nastroje/lek-proti-bolesti.svg" }, { cs: "Lék proti alergii", file: "images/veterina/nastroje/lek-proti-alergii.svg" }, { cs: "Přípravek proti blechám", file: "images/veterina/nastroje/lek-proti-blecham.svg" }, { cs: "Lék proti červům", file: "images/veterina/nastroje/lek-proti-cervum.svg" }, { cs: "Lék proti roztočům", file: "images/veterina/nastroje/lek-proti-roztocum.svg" }, { cs: "Lék proti plísním", file: "images/veterina/nastroje/lek-proti-plisni.svg" }, { cs: "Lék na štítnou žlázu", file: "images/veterina/nastroje/lek-stitna-zlaza.svg" }, { cs: "Lék proti zánětu", file: "images/veterina/nastroje/lek-proti-zanetu.svg" }, { cs: "Lék na změkčení trusu", file: "images/veterina/nastroje/lek-zmekceni-trusu.svg" }, { cs: "Uklidňující lék", file: "images/veterina/nastroje/lek-uklidneni.svg" }]
    },
    {
      heading: "Ordinace (Na veterině)",
      parts: [{ text: "Autor: projekt Kočičí tělo pod lupou. Vlastní kresba nakreslená přímo pro tuto aplikaci." }],
      licence: [{ text: "Licence: MIT, stejně jako kód aplikace." }],
      changes: [{ text: "Úpravy: žádné, jde o původní kresbu." }],
      figures: [{ cs: "Ordinace veterináře", file: "images/veterina/ordinace.svg" }]
    },
    {
      heading: "Vystrašená kočka (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Hisashi", href: "https://commons.wikimedia.org/wiki/File:Hissing_Cat_in_Japan_2009-07-05_(cropped).jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 2.0", href: "https://creativecommons.org/licenses/by-sa/2.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP." }],
      figures: [{ cs: "Vystrašená kočka", file: "images/veterina/vystrasena-kocka.webp" }]
    },
    {
      heading: "Pacient Rádža (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Alikai (Flickr)", href: "https://commons.wikimedia.org/wiki/File:Cub_on_log_(2813470590).jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY 2.0", href: "https://creativecommons.org/licenses/by/2.0/" }, { text: "." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Rádža", file: "images/veterina/pacienti/radza.webp" }, { cs: "Pacient Rádža na stole", file: "images/veterina/vyrezy/radza.webp" }]
    },
    {
      heading: "Vystrašený Rádža (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "BurgersZoo", href: "https://commons.wikimedia.org/wiki/File:Young_tiger_cub_at_Burgers%27_Zoo_Arnhem.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY 2.0", href: "https://creativecommons.org/licenses/by/2.0/" }, { text: "." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP." }],
      figures: [{ cs: "Vystrašené tygří mládě", file: "images/veterina/pacienti/radza-syci.webp" }]
    },
    {
      heading: "Pacientka Vrtulka (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Syrio", href: "https://commons.wikimedia.org/wiki/File:Gatto_randagio_a_Rovina.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacientka Vrtulka", file: "images/veterina/pacienti/vrtulka.webp" }, { cs: "Pacientka Vrtulka na stole", file: "images/veterina/vyrezy/vrtulka.webp" }]
    },
    {
      heading: "Návštěva Bublina (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Alexey Komarov", href: "https://commons.wikimedia.org/wiki/File:Citizen_of_Br%C3%A4nn%C3%B6.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Návštěva Bublina", file: "images/veterina/pacienti/bublina.webp" }, { cs: "Návštěva Bublina na stole", file: "images/veterina/vyrezy/bublina.webp" }]
    },
    {
      heading: "Pacientka Šuma (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Magnus Johansson", href: "https://commons.wikimedia.org/wiki/File:Eurasian_lynx2_(14825149178).jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 2.0", href: "https://creativecommons.org/licenses/by-sa/2.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacientka Šuma", file: "images/veterina/pacienti/suma.webp" }, { cs: "Pacientka Šuma na stole", file: "images/veterina/vyrezy/suma.webp" }]
    },
    {
      heading: "Pacient Fred (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Alfredo Gutiérrez", href: "https://commons.wikimedia.org/wiki/File:Ferret_2008.png" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Fred", file: "images/veterina/pacienti/fred.webp" }, { cs: "Pacient Fred na stole", file: "images/veterina/vyrezy/fred.webp" }]
    },
    {
      heading: "Pacientka Bodlinka (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Francesco Canu", href: "https://commons.wikimedia.org/wiki/File:Young_Erinaceus_europaeus.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 3.0", href: "https://creativecommons.org/licenses/by-sa/3.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacientka Bodlinka", file: "images/veterina/pacienti/bodlinka.webp" }, { cs: "Pacientka Bodlinka na stole", file: "images/veterina/vyrezy/bodlinka.webp" }]
    },
    {
      heading: "Koťata (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Valenzuela400", href: "https://commons.wikimedia.org/wiki/File:My_kittens3.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; pro vyšetřovací stůl oříznuto a doplněno o okraj krabice." }],
      figures: [{ cs: "Koťata", file: "images/veterina/pacienti/kotata.webp" }, { cs: "Koťata v krabici na stole", file: "images/veterina/vyrezy/kotata.webp" }]
    },
    {
      heading: "Pacient Punťa (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Laviolettajack", href: "https://commons.wikimedia.org/wiki/File:Smooth_Jack_Russell_Terrier.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Punťa", file: "images/veterina/pacienti/punta.webp" }, { cs: "Pacient Punťa na stole", file: "images/veterina/vyrezy/punta.webp" }]
    },
    {
      heading: "Pacientka Sova (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Michael Gäbler", href: "https://commons.wikimedia.org/wiki/File:Strix_aluco_(Linnaeus,_1758).jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY 3.0", href: "https://creativecommons.org/licenses/by/3.0/" }, { text: "." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacientka Sova", file: "images/veterina/pacienti/sova.webp" }, { cs: "Pacientka Sova na stole", file: "images/veterina/vyrezy/sova.webp" }]
    },
    {
      heading: "Pacientka Ája (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "zoofanatic (Flickr)", href: "https://commons.wikimedia.org/wiki/File:Snow_leopard_cub_(9654242595).jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY 2.0", href: "https://creativecommons.org/licenses/by/2.0/" }, { text: ". Košík a deku jsme nakreslili sami." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí a pro umístění na vyšetřovací stůl vloženo do košíku, který jsme sami nakreslili." }],
      figures: [{ cs: "Pacientka Ája", file: "images/veterina/pacienti/aja.webp" }, { cs: "Pacientka Ája v košíku na stole", file: "images/veterina/vyrezy/aja.webp" }]
    },
    {
      heading: "Pacientka Hvězdička (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Jessie Tarbox Beals, asi 1907", href: "https://commons.wikimedia.org/wiki/File:White_cat_beneath_a_Christmas_tree,_ca._1907_(15337485476).jpg" }, { text: ". Zdroj: Schlesinger Library, Harvard University, přes Wikimedia Commons." }],
      licence: [{ text: "Licence: volné dílo (public domain)." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacientka Hvězdička", file: "images/veterina/pacienti/hvezdicka.webp" }, { cs: "Pacientka Hvězdička na stole", file: "images/veterina/vyrezy/hvezdicka.webp" }]
    },
    {
      heading: "Pacient Silvestr (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Ambo100", href: "https://commons.wikimedia.org/wiki/File:Scared_cat2.jpg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: volné dílo (public domain)." }],
      changes: [{ text: "Úpravy: zmenšeno a převedeno do formátu WebP; vyříznuto z pozadí pro umístění na vyšetřovací stůl." }],
      figures: [{ cs: "Pacient Silvestr", file: "images/veterina/pacienti/silvestr.webp" }, { cs: "Pacient Silvestr na stole", file: "images/veterina/vyrezy/silvestr.webp" }]
    },
    {
      heading: "Přepravka, krabice, dort a stromeček (Na veterině)",
      parts: [{ text: "Autor: projekt Kočičí tělo pod lupou. Vlastní kresby nakreslené přímo pro tuto aplikaci." }],
      licence: [{ text: "Licence: MIT, stejně jako kód aplikace." }],
      changes: [{ text: "Úpravy: žádné, jde o původní kresby." }],
      figures: [{ cs: "Zavřená přepravka", file: "images/veterina/prepravka.svg" }, { cs: "Zavřená krabice s překvapením", file: "images/veterina/prekvapeni.svg" }, { cs: "Kulatá krabice s mašlí", file: "images/veterina/krabice-dort.svg" }, { cs: "Dort se svíčkami", file: "images/veterina/dort.svg" }, { cs: "Vánoční stromeček", file: "images/veterina/stromecek.svg" }]
    }
  ],

  soundsHeading: "Zvuky",
  sounds: [
    {
      heading: "Mňoukání nemocné kočky 1 (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Dan Crosby", href: "https://commons.wikimedia.org/wiki/File:Meow.ogg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 3.0", href: "https://creativecommons.org/licenses/by-sa/3.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: hlasitost sjednocena s ostatními zvuky a převedeno do formátu MP3." }],
      figures: [{ cs: "Mňoukání nemocné kočky 1", file: "sounds/veterina/mnoukani-1.mp3" }]
    },
    {
      heading: "Mňoukání nemocné kočky 2 (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Jeanot", href: "https://commons.wikimedia.org/wiki/File:Felis_silvestris_catus.ogg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 2.5", href: "https://creativecommons.org/licenses/by-sa/2.5/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: hlasitost sjednocena s ostatními zvuky a převedeno do formátu MP3." }],
      figures: [{ cs: "Mňoukání nemocné kočky 2", file: "sounds/veterina/mnoukani-2.mp3" }]
    },
    {
      heading: "Předení vyléčené kočky 1 (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Mysid", href: "https://commons.wikimedia.org/wiki/File:Purring_cat.oga" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: volné dílo (public domain)." }],
      changes: [{ text: "Úpravy: zkráceno, hlasitost sjednocena s ostatními zvuky a převedeno do formátu MP3." }],
      figures: [{ cs: "Předení vyléčené kočky 1", file: "sounds/veterina/predeni-1.mp3" }]
    },
    {
      heading: "Předení vyléčené kočky 2 (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Adam Cuerden", href: "https://commons.wikimedia.org/wiki/File:Whiskers%27_purr.ogg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: volné dílo (public domain)." }],
      changes: [{ text: "Úpravy: zkráceno, hlasitost sjednocena s ostatními zvuky a převedeno do formátu MP3." }],
      figures: [{ cs: "Předení vyléčené kočky 2", file: "sounds/veterina/predeni-2.mp3" }]
    },
    {
      heading: "Syčení vystrašené kočky (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Zabuhailo", href: "https://commons.wikimedia.org/wiki/File:Cat_hissing_-_Zabuhailo.wav" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC0", href: "https://creativecommons.org/publicdomain/zero/1.0/" }, { text: " (volné dílo)." }],
      changes: [{ text: "Úpravy: hlasitost sjednocena s ostatními zvuky a převedeno do formátu MP3." }],
      figures: [{ cs: "Syčení vystrašené kočky", file: "sounds/veterina/syceni.mp3" }]
    },
    {
      heading: "Vrčení tygra (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "schots", href: "https://commons.wikimedia.org/wiki/File:439280_schots_angry-tiger.wav" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC0", href: "https://creativecommons.org/publicdomain/zero/1.0/" }, { text: " (volné dílo)." }],
      changes: [{ text: "Úpravy: zkráceno, hlasitost sjednocena s ostatními zvuky a převedeno do formátu MP3." }],
      figures: [{ cs: "Vrčení tygra", file: "sounds/veterina/tygr.mp3" }]
    },
    {
      heading: "Volání rysa (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Yle Arkisto (archiv finského rozhlasu)", href: "https://freesound.org/people/YleArkisto/sounds/243496/" }, { text: ". Zdroj: Freesound." }],
      licence: [{ text: "Licence: " }, { text: "CC BY 4.0", href: "https://creativecommons.org/licenses/by/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zkráceno, hlasitost sjednocena s ostatními zvuky a převedeno do formátu MP3." }],
      figures: [{ cs: "Volání rysa", file: "sounds/veterina/rys.mp3" }]
    },
    {
      heading: "Fretka si hraje (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "J.Zazvurek", href: "https://freesound.org/people/J.Zazvurek/sounds/155115/" }, { text: ". Zdroj: Freesound." }],
      licence: [{ text: "Licence: " }, { text: "CC BY 4.0", href: "https://creativecommons.org/licenses/by/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zkráceno, hlasitost sjednocena s ostatními zvuky a převedeno do formátu MP3." }],
      figures: [{ cs: "Fretka si hraje", file: "sounds/veterina/fretka.mp3" }]
    },
    {
      heading: "Ohňostroj (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "thore", href: "https://commons.wikimedia.org/wiki/File:1_minute_silvester_at_2_30_am_in_berlin.ogg" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: volné dílo (public domain)." }],
      changes: [{ text: "Úpravy: zkráceno, hlasitost sjednocena s ostatními zvuky a převedeno do formátu MP3." }],
      figures: [{ cs: "Ohňostroj", file: "sounds/veterina/ohnostroj.mp3" }]
    },
    {
      heading: "Funění ježka (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "fthgurdy", href: "https://freesound.org/people/fthgurdy/sounds/528183/" }, { text: ". Zdroj: Freesound." }],
      licence: [{ text: "Licence: " }, { text: "CC0", href: "https://creativecommons.org/publicdomain/zero/1.0/" }, { text: " (volné dílo)." }],
      changes: [{ text: "Úpravy: zkráceno, hlasitost sjednocena s ostatními zvuky a převedeno do formátu MP3." }],
      figures: [{ cs: "Funění ježka", file: "sounds/veterina/jezek.mp3" }]
    },
    {
      heading: "Pláč malých koťat (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "videog", href: "https://freesound.org/people/videog/sounds/149191/" }, { text: ". Zdroj: Freesound." }],
      licence: [{ text: "Licence: " }, { text: "CC0", href: "https://creativecommons.org/publicdomain/zero/1.0/" }, { text: " (volné dílo)." }],
      changes: [{ text: "Úpravy: zkráceno, hlasitost sjednocena s ostatními zvuky a převedeno do formátu MP3." }],
      figures: [{ cs: "Pláč malých koťat", file: "sounds/veterina/kotata.mp3" }]
    },
    {
      heading: "Štěkání malého psa (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Garuda1982", href: "https://freesound.org/people/Garuda1982/sounds/528284/" }, { text: ". Zdroj: Freesound." }],
      licence: [{ text: "Licence: " }, { text: "CC0", href: "https://creativecommons.org/publicdomain/zero/1.0/" }, { text: " (volné dílo)." }],
      changes: [{ text: "Úpravy: zkráceno, hlasitost sjednocena s ostatními zvuky a převedeno do formátu MP3." }],
      figures: [{ cs: "Štěkání malého psa", file: "sounds/veterina/pes.mp3" }]
    },
    {
      heading: "Volání puštíka (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "Alvaro Ortiz Troncoso (xeno-canto)", href: "https://commons.wikimedia.org/wiki/File:Strix_aluco_-_Tawny_Owl_XC500920.mp3" }, { text: ". Zdroj: Wikimedia Commons." }],
      licence: [{ text: "Licence: " }, { text: "CC BY-SA 4.0", href: "https://creativecommons.org/licenses/by-sa/4.0/" }, { text: ". Naši upravenou verzi sdílíme pod stejnou licencí." }],
      changes: [{ text: "Úpravy: zkráceno, hlasitost sjednocena s ostatními zvuky a převedeno do formátu MP3." }],
      figures: [{ cs: "Volání puštíka", file: "sounds/veterina/sova.mp3" }]
    },
    {
      heading: "Křik mláděte irbise (Na veterině)",
      parts: [{ text: "Autor: " }, { text: "messo1997", href: "https://freesound.org/people/messo1997/sounds/683661/" }, { text: ". Zdroj: Freesound." }],
      licence: [{ text: "Licence: " }, { text: "CC0", href: "https://creativecommons.org/publicdomain/zero/1.0/" }, { text: " (volné dílo)." }],
      changes: [{ text: "Úpravy: zkráceno jen na hlas irbise, hlasitost sjednocena s ostatními zvuky a převedeno do formátu MP3." }],
      figures: [{ cs: "Křik mláděte irbise", file: "sounds/veterina/irbis.mp3" }]
    }
  ],

  textsHeading: "Odborné zdroje",
  texts: [
    [{ text: "Latinské názvy odpovídají mezinárodnímu seznamu Nomina Anatomica Veterinaria (6. vydání, 2017)." }],
    [{ text: "Všechny údaje v textech jsme ověřili alespoň v jednom odborném zdroji. Úplný seznam zdrojů je v souboru " },
     { text: "sources/references.md", href: "https://github.com/elenates/cats-anatomy/blob/main/sources/references.md" }, { text: "." }],
    [{ text: "Podrobnosti ke každému obrázku jsou v souboru " },
     { text: "sources/image-licenses.md", href: "https://github.com/elenates/cats-anatomy/blob/main/sources/image-licenses.md" }, { text: "." }]
  ],

  privacyHeading: "Soukromí",
  privacy: [
    [{ text: "Aplikace nic neposílá na internet a neukládá žádné osobní údaje. Jméno na diplomu se nikam neukládá." }],
    [{ text: "Prohlížeč si pamatuje pouze stav přepínačů Popisky, Latinsky a Pro zvídavé." }]
  ],

  codeHeading: "Zdrojový kód",
  code: [
    [{ text: "Zdrojový kód aplikace je volně dostupný na " }, { text: "GitHubu", href: "https://github.com/elenates/cats-anatomy" },
     { text: " pod licencí MIT." }]
  ]
};
