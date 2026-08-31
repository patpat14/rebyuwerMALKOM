// Database of 80 Multiple Choice Questions with Correct Answers
const rawQuestions = [
  // SEKSYON A: SINING (1-10)
  { id: 1, section: "SINING", question: "Ano ang tawag sa anumang may angking hugis katulad ng mukha?", options: ["A. Komposisyon", "B. Anyo", "C. Anatomiya", "D. Perspektibo"], answer: "B. Anyo" },
  { id: 2, section: "SINING", question: "Alin sa mga sumusunod ang tumutukoy sa pagbuo ng kaalaman o hugis batay sa iyong pananaw?", options: ["A. Komposisyon", "B. Anyo", "C. Anatomiya", "D. Perspektibo"], answer: "D. Perspektibo" },
  { id: 3, section: "SINING", question: "Ang layunin ng pangangailangan na ito ng sining ay maunawaan kung paanong naigagalaw ang mga bahagi ng katawan.", options: ["A. Komposisyon", "B. Anyo", "C. Anatomiya", "D. Perspektibo"], answer: "C. Anatomiya" },
  { id: 4, section: "SINING", question: "Ang komposisyon ay nagsisimula sa kawalan hanggang sa makabuo ng isang kabuuan.", options: ["A. Tama", "B. Mali"], answer: "A. Tama" },
  { id: 5, section: "SINING", question: "Ang \"rule of thirds\" ay ipinakikita ng halaga at pag-iilaw.", options: ["A. Tama", "B. Mali"], answer: "B. Mali" },
  { id: 6, section: "SINING", question: "Alin sa sumusunod ang tumutukoy sa anyo?", options: ["A. Kulay", "B. Anino", "C. Hugis", "D. Tunog"], answer: "C. Hugis" },
  { id: 7, section: "SINING", question: "Ito ay isa sa pinakamadadaling sanaying kakayahan at maaaring ilarawan sa kaisipan at sa aktuwal.", options: ["A. Komposisyon", "B. Anyo", "C. Anatomiya", "D. Perspektibo"], answer: "B. Anyo" },
  { id: 8, section: "SINING", question: "Ito ay ang pag-unawa sa mga bagay mula sa mata ng tumitingin, maaaring malapit o malayo, malaki o maliit.", options: ["A. Komposisyon", "B. Anyo", "C. Anatomiya", "D. Perspektibo"], answer: "D. Perspektibo" },
  { id: 9, section: "SINING", question: "Sa pag-aaral ng halaga, kabilang ang pag-iilaw at anino.", options: ["A. Tama", "B. Mali"], answer: "A. Tama" },
  { id: 10, section: "SINING", question: "Ang \"The Last Supper\" ni Leonardo Da Vinci ay halimbawa ng mahusay na komposisyon gamit ang golden sections.", options: ["A. Tama", "B. Mali"], answer: "A. Tama" },

  // SEKSYON B: PANITIKAN (11-30)
  { id: 11, section: "PANITIKAN", question: "Alin ang salitang-ugat ng Panitikan?", options: ["A. Panitik", "B. Itik", "C. Titik", "D. Paniki"], answer: "C. Titik" },
  { id: 12, section: "PANITIKAN", question: "Ang panitikan ay maaaring pasalin-dila, pasulat, o pasalintroniko.", options: ["A. Tama", "B. Mali"], answer: "A. Tama" },
  { id: 13, section: "PANITIKAN", question: "Isa sa kahalagahan ng panitikan ay mapahalagahan ang wika, sining, halagang pansarili, at iba pa.", options: ["A. Tama", "B. Mali"], answer: "A. Tama" },
  { id: 14, section: "PANITIKAN", question: "Anyo ng panitikan na nasusulat sa karaniwang takbo ng pangungusap.", options: ["A. Pelikula", "B. Patula", "C. Tuluyan", "D. Nobela"], answer: "C. Tuluyan" },
  { id: 15, section: "PANITIKAN", question: "Tumutukoy sa kakayahan o kasanayan.", options: ["A. Komunikasyon", "B. Malikhaing", "C. Sining", "D. Panitikan"], answer: "C. Sining" },
  { id: 16, section: "PANITIKAN", question: "Anong uri ng panitikan ang \"Ang Talinghaga sa may Ari ng Ubasan\"?", options: ["A. Pabula", "B. Parabula", "C. Alamat", "D. Anekdota"], answer: "B. Parabula" },
  { id: 17, section: "PANITIKAN", question: "Ang \"Pagong at Matsing\" ay isang halimbawa ng:", options: ["A. Alamat", "B. Parabula", "C. Nobela", "D. Pabula"], answer: "D. Pabula" },
  { id: 18, section: "PANITIKAN", question: "Ang \"Sampung Dalaga\" ay isang halimbawa ng:", options: ["A. Alamat", "B. Parabula", "C. Nobela", "D. Karagatan"], answer: "B. Parabula" },
  { id: 19, section: "PANITIKAN", question: "Ang dulang nagtatanghal sa paghahanap ni Santa Elena sa mahal na krus na kinamatayan ni Hesus.", options: ["A. Tibag", "B. Senakulo", "C. Moro-moro", "D. Panunuluyan"], answer: "A. Tibag" },
  { id: 20, section: "PANITIKAN", question: "Ang tulang ito ay binibigyang-pansin ang buhay, pagpapakasakit, kamatayan, at muling pagkabuhay ng Panginoong Hesukristo.", options: ["A. Moro-moro", "B. Tibag", "C. Senakulo", "D. Salubong"], answer: "C. Senakulo" },
  { id: 21, section: "PANITIKAN", question: "Hindi nagagamit ang panitikan sa pakikipag-ugnayan sa ating kapwa.", options: ["A. Tama", "B. Mali"], answer: "B. Mali" },
  { id: 22, section: "PANITIKAN", question: "Ang Panitikan ay bunga ng salita na isinatitik.", options: ["A. Tama", "B. Mali"], answer: "A. Tama" },
  { id: 23, section: "PANITIKAN", question: "Ang salitang Panitikan ay nagmula sa salitang Latin na:", options: ["A. Littera", "B. Litera", "C. Literatura", "D. Litrato"], answer: "A. Littera" },
  { id: 24, section: "PANITIKAN", question: "Ito ay isang mahabang kuwentong piksyon na hinahati sa iba't ibang kabanata.", options: ["A. Maikling Kuwento", "B. Nobela", "C. Pabula", "D. Anekdota"], answer: "B. Nobela" },
  { id: 25, section: "PANITIKAN", question: "Ito ay akdang ang mga tauhan ay mga hayop.", options: ["A. Alamat", "B. Parabula", "C. Pabula", "D. Anekdota"], answer: "C. Pabula" },
  { id: 26, section: "PANITIKAN", question: "Ito ay isang komposisyong kalimitang naglalaman ng personal na kuru-kuro ng may-akda.", options: ["A. Nobela", "B. Dula", "C. Sanaysay", "D. Talambuhay"], answer: "C. Sanaysay" },
  { id: 27, section: "PANITIKAN", question: "Ito ay isinalaysay ang kasaysayan ng buhay ng isang tao na batay sa mga tunay na impormasyon.", options: ["A. Nobela", "B. Dula", "C. Sanaysay", "D. Talambuhay"], answer: "D. Talambuhay" },
  { id: 28, section: "PANITIKAN", question: "Ang awit at korido ay parehong nagsasalaysay ng buhay ng mga mahal na tao. Ano ang pagkakaiba ng korido sa awit?", options: ["A. Mas mahaba ang korido", "B. Walang tugma ang korido", "C. Ang korido ay may wawaluhing (8) pantig", "D. Ang korido ay tungkol sa pag-ibig lamang"], answer: "C. Ang korido ay may wawaluhing (8) pantig" },
  { id: 29, section: "PANITIKAN", question: "Ito ay tulang nagsasalaysay ng kabayanihan at pakikipagtunggali ng isang tao laban sa mga kaaway na may tagpuang kababalaghan.", options: ["A. Awit", "B. Korido", "C. Epiko", "D. Oda"], answer: "C. Epiko" },
  { id: 30, section: "PANITIKAN", question: "Ang tulang ito ay may labing-apat (14) na taludtod at naghahatid ng aral sa mga mambabasa.", options: ["A. Dalit", "B. Oda", "C. Soneto", "D. Elehiya"], answer: "C. Soneto" },

  // SEKSYON C: PANUNURING PAMPANITIKAN (31-40)
  { id: 31, section: "PANUNURI", question: "Sila ang mga nagsisiganap at nagbibigay-buhay sa panitikan.", options: ["A. Tagpuan", "B. Tauhan", "C. Paksa", "D. Dayalogo"], answer: "B. Tauhan" },
  { id: 32, section: "PANUNURI", question: "Ito ay pagsipat sa aspeto ng sining ng pagkakalikha ng panulat o panoorin.", options: ["A. Tagpuan", "B. Tauhan", "C. Paksa", "D. Teknikal na Aspeto"], answer: "D. Teknikal na Aspeto" },
  { id: 33, section: "PANUNURI", question: "Ito ay uri ng pagganap ng tauhan na nagkikimkim ng kaniyang damdamin.", options: ["A. Subdued", "B. Hysterical", "C. Building Up", "D. Descending"], answer: "A. Subdued" },
  { id: 34, section: "PANUNURI", question: "Ito ay uri ng pagganap ng tauhan na may mababang emosyon sa una ngunit tumataas ito habang tumatagal.", options: ["A. Subdued", "B. Hysterical", "C. Building Up", "D. Descending"], answer: "C. Building Up" },
  { id: 35, section: "PANUNURI", question: "Ito ay isang Bisang Pampanitikan na naglalayong baguhin ang ating kaisipan hinggil sa ating nabasa, napanuod, o nakitang panitikan.", options: ["A. Bisang Pangkaisipan", "B. Bisang Pandamdamin", "C. Bisang Pangkaasalan", "D. Bisang Pambansa"], answer: "A. Bisang Pangkaisipan" },
  { id: 36, section: "PANUNURI", question: "Ang bisang pandamdamin ay tumutukoy sa epekto o pagbabagong naganap sa iyong __________ matapos basahin ang akda.", options: ["A. Kaisipan", "B. Damdamin", "C. Kaasalan", "D. Paniniwala"], answer: "B. Damdamin" },
  { id: 37, section: "PANUNURI", question: "Ilan ang bisang pampanitikan?", options: ["A. Isa", "B. Dalawa", "C. Tatlo", "D. Apat"], answer: "C. Tatlo" },
  { id: 38, section: "PANUNURI", question: "Ang panunuri ay isang kaisipang hindi tapos ayon kay:", options: ["A. Ramos at Mendiola", "B. Alejandro G. Abadilla", "C. Jose Rizal", "D. Lope K. Santos"], answer: "A. Ramos at Mendiola" },
  { id: 39, section: "PANUNURI", question: "Ayon kay Alejandro G. Abadilla, ano ang kailangan ng isang kritiko upang maging tiyak na kapakinabangan ng panitikan ang kanyang pagmamalasakit?", options: ["A. Talino", "B. Tigas ng damdaming naninindigan", "C. Kasikatan", "D. Maraming pera"], answer: "B. Tigas ng damdaming naninindigan" },
  { id: 40, section: "PANUNURI", question: "Ang kritiko ay dapat na handang kilalanin ang sarili bilang manunuri ng:", options: ["A. Lipunan", "B. Akdang pampanitikan", "C. Mambabasa", "D. Ideolohiya"], answer: "B. Akdang pampanitikan" },

  // SEKSYON D: TEORYANG PAMPANITIKAN (41-60)
  { id: 41, section: "TEORYA", question: "Romantisismo: Damdamin; Pormalistiko: __________", options: ["A. Isipan", "B. Istruktura/Katangian ng akda", "C. Tao", "D. Katotohanan"], answer: "B. Istruktura/Katangian ng akda" },
  { id: 42, section: "TEORYA", question: "Klasismo: Isipan; Realismo: __________", options: ["A. Damdamin", "B. Katotohanan", "C. Katangian", "D. Tao"], answer: "B. Katotohanan" },
  { id: 43, section: "TEORYA", question: "Bayograpikal: Karanasan; Siko-Analitiko: __________", options: ["A. Maturidad", "B. Katotohanan", "C. Katangian", "D. Tao"], answer: "A. Maturidad" },
  { id: 44, section: "TEORYA", question: "Ang teoryang ito ay naglalayong bigyan ng karapatan ang mga kababaihan.", options: ["A. Klasismo", "B. Romantisismo", "C. Pormalistiko", "D. Feminismo"], answer: "D. Feminismo" },
  { id: 45, section: "TEORYA", question: "Ang teoryang ito ay nakatuon sa proseso ng pagiging (being) at hindi pagkakaroon ng tamang sistema ng paniniwala ang pinahahalagahan ng tao upang mabuhay.", options: ["A. Klasismo", "B. Romantisismo", "C. Eksistensyalismo", "D. Feminismo"], answer: "C. Eksistensyalismo" },
  { id: 46, section: "TEORYA", question: "Ito rin ay kilala bilang teoryang di-makatao.", options: ["A. Klasismo", "B. Istrukturalismo", "C. Eksistensyalismo", "D. Feminismo"], answer: "B. Istrukturalismo" },
  { id: 47, section: "TEORYA", question: "Ang teoryang ito ay naniniwala na ang tao ang sukatan ng lahat ng bagay.", options: ["A. Klasismo", "B. Humanismo", "C. Realismo", "D. Romantisismo"], answer: "B. Humanismo" },
  { id: 48, section: "TEORYA", question: "Ang teoryang ito ay naniniwala na ang wika ay humuhubog sa kalayaang panlipunan.", options: ["A. Klasismo", "B. Istrukturalismo", "C. Eksistensyalismo", "D. Feminismo"], answer: "B. Istrukturalismo" },
  { id: 49, section: "TEORYA", question: "Ang \"Noli Me Tangere\" at \"El Filibusterismo\" ay mga halimbawa ng akdang nabibilang sa teoryang:", options: ["A. Romantisismo", "B. Realismo", "C. Klasismo", "D. Pormalistiko"], answer: "B. Realismo" },
  { id: 50, section: "TEORYA", question: "Ang \"Florante at Laura\" ay isang halimbawa ng akdang nabibilang sa teoryang:", options: ["A. Romantisismo", "B. Realismo", "C. Klasismo", "D. Pormalistiko"], answer: "C. Klasismo" },
  { id: 51, section: "TEORYA", question: "Ang teoryang ito ay umusbong at lumaganap sa Gresya bago pa man isinilang si Kristo.", options: ["A. Realismo", "B. Humanismo", "C. Klasismo", "D. Romantisismo"], answer: "C. Klasismo" },
  { id: 52, section: "TEORYA", question: "Ang teoryang ito ay may dalawang uri: tradisyunal at rebolusyunaryo.", options: ["A. Realismo", "B. Humanismo", "C. Klasismo", "D. Romantisismo"], answer: "D. Romantisismo" },
  { id: 53, section: "TEORYA", question: "Ang teoryang ito ay naniniwala na ang ekonomiya ang motibo ng lipunan ayon kay Freud.", options: ["A. Eksistensyalismo", "B. Siko-Analitiko", "C. Istrukturalismo", "D. Feminismo"], answer: "B. Siko-Analitiko" },
  { id: 54, section: "TEORYA", question: "Ang \"Ang Magkakapatid\" ni Rogelio Sikat ay halimbawa ng akdang nabibilang sa teoryang:", options: ["A. Klasismo", "B. Romantisismo", "C. Eksistensyalismo", "D. Feminismo"], answer: "C. Eksistensyalismo" },
  { id: 55, section: "TEORYA", question: "Ang \"Sa Ngalan ng Ina\" ni Amanda Bartolome ay halimbawa ng akdang nabibilang sa teoryang:", options: ["A. Klasismo", "B. Istrukturalismo", "C. Eksistensyalismo", "D. Feminismo"], answer: "B. Istrukturalismo" },
  { id: 56, section: "TEORYA", question: "Ang \"Sa Ngalan ng Ina, Anak, ng Diwata't Paraluman\" ni Lilia Quindoza Santiago ay halimbawa ng akdang nabibilang sa teoryang:", options: ["A. Klasismo", "B. Istrukturalismo", "C. Eksistensyalismo", "D. Feminismo"], answer: "D. Feminismo" },
  { id: 57, section: "TEORYA", question: "Alin sa sumusunod ang HINDI kabilang sa teoryang pampanitikan?", options: ["A. Bayograpikal", "B. Historikal", "C. Matematikal", "D. Pormalistiko"], answer: "C. Matematikal" },
  { id: 58, section: "TEORYA", question: "Ang teoryang ito ay sumasaliksik sa impluwensya ng buhay ng may-akda sa kanyang akda.", options: ["A. Bayograpikal", "B. Historikal", "C. Realismo", "D. Klasismo"], answer: "A. Bayograpikal" },
  { id: 59, section: "TEORYA", question: "Ang teoryang ito ay sumasaliksik sa konteksto ng panahon at politika sa akda.", options: ["A. Bayograpikal", "B. Historikal", "C. Realismo", "D. Klasismo"], answer: "B. Historikal" },
  { id: 60, section: "TEORYA", question: "Ang teoryang ito ay nakatuon sa pisikal na katangian ng akda: nilalaman, kaanyuan, at paraan ng pagkakasulat.", options: ["A. Realismo", "B. Pormalistiko", "C. Klasismo", "D. Humanismo"], answer: "B. Pormalistiko" },

  // SEKSYON E: PELIKULA (61-70)
  { id: 61, section: "PELIKULA", question: "Ano ang tawag sa pelikula bilang anyo ng panitikan?", options: ["A. Panitikang Patula", "B. Panitikang Tabing", "C. Panitikang Tuluyan", "D. Panitikang Digital"], answer: "B. Panitikang Tabing" },
  { id: 62, section: "PELIKULA", question: "Ang pelikulang \"Ang Tatay Kong Nanay\" (1978) na pinagbidahan ni Dolphy ay tungkol sa:", options: ["A. Isang baklang tsuper", "B. Isang amang naging ina upang mabuhay ang pamilya", "C. Transgender identity", "D. Lesbian love"], answer: "B. Isang amang naging ina upang mabuhay ang pamilya" },
  { id: 63, section: "PELIKULA", question: "Sinong direktor ang gumawa ng pelikulang \"Bakit Ka Mahalaga?\" (1994) na tungkol sa isang baklang tsuper na nagsusulong ng pagkakapantay-pantay?", options: ["A. Dolphy", "B. Lino Brocka", "C. Paolo Ballesteros", "D. Samantha Lee"], answer: "B. Lino Brocka" },
  { id: 64, section: "PELIKULA", question: "Ang pelikulang \"Die Beautiful\" (2016) ay tungkol sa temang:", options: ["A. Lesbian love", "B. Transgender identity", "C. Ama na naging ina", "D. Baklang tsuper"], answer: "B. Transgender identity" },
  { id: 65, section: "PELIKULA", question: "Ang \"Baka Bukas\" (2016) ni Samantha Lee ay tungkol sa temang:", options: ["A. Lesbian love", "B. Transgender identity", "C. Ama na naging ina", "D. Baklang tsuper"], answer: "A. Lesbian love" },
  { id: 66, section: "PELIKULA", question: "Ano ang ibig sabihin ng CGI sa pelikula?", options: ["A. Computer Generated Images", "B. Computer Generated Imagery", "C. Creative Graphic Interface", "D. Cinematic Graphic Integration"], answer: "B. Computer Generated Imagery" },
  { id: 67, section: "PELIKULA", question: "Ang sinematograpiya ay ang sining ng:", options: ["A. Paglalapat ng tunog", "B. Motion picture photography", "C. Pagsulat ng iskrip", "D. Pagdidirehe ng pelikula"], answer: "B. Motion picture photography" },
  { id: 68, section: "PELIKULA", question: "Ayon kay Dr. Rhoderick Nuncio, ano ang tawag sa pamantayan ng panonood batay sa Literasing Pampelikula?", options: ["A. Pasado", "B. Panonood", "C. Pagsusuri", "D. Pagpapahalaga"], answer: "A. Pasado" },
  { id: 69, section: "PELIKULA", question: "Ang sining bilang ikalimang makrong kasanayan ay itinuturing na:", options: ["A. Pamantayang akademiko", "B. Pamantayang estetiko", "C. Pamantayang teknikal", "D. Pamantayang kultural"], answer: "B. Pamantayang estetiko" },
  { id: 70, section: "PELIKULA", question: "Alin sa sumusunod ang HINDI genre ng pelikula?", options: ["A. Drama", "B. Komedya", "C. Nobela", "D. Horror"], answer: "C. Nobela" },

  // SEKSYON F: GITLING (71-80)
  { id: 71, section: "GITLING", question: "Kailan ginagamitan ng gitling ang isang salita?", options: ["A. Kapag ang panlapi ay nagtatapos sa patinig at ang salitang-ugat ay nagsisimula sa patinig", "B. Kapag ang panlaping nagtatapos sa katinig ay ginamitan ng salitang-ugat na nagsisimula sa patinig", "C. Kapag ang panlapi at salitang-ugat ay parehong nagtatapos sa katinig", "D. Kapag ang salita ay may tatlong pantig"], answer: "B. Kapag ang panlaping nagtatapos sa katinig ay ginamitan ng salitang-ugat na nagsisimula sa patinig" },
  { id: 72, section: "GITLING", question: "Alin sa sumusunod ang tamang paggamit ng gitling?", options: ["A. Pagibig", "B. Pag-ibig", "C. Pag ibig", "D. Pag_ibig"], answer: "B. Pag-ibig" },
  { id: 73, section: "GITLING", question: "Alin sa sumusunod ang WALANG gitling?", options: ["A. Mag-aral", "B. Nag-isa", "C. Pagmamahal", "D. Tag-ulan"], answer: "C. Pagmamahal" },
  { id: 74, section: "GITLING", question: "Alin ang tamang isulat?", options: ["A. may-ari (may ari-arian)", "B. mayari (tapos na gawin)", "C. parehong tama depende sa kahulugan", "D. parehong mali"], answer: "C. parehong tama depende sa kahulugan" },
  { id: 75, section: "GITLING", question: "Alin sa sumusunod ang tamang paggamit ng gitling sa pag-uulit ng salita?", options: ["A. araw-araw", "B. araw araw", "C. arawaraw", "D. ara-waraw"], answer: "A. araw-araw" },
  { id: 76, section: "GITLING", question: "Alin sa sumusunod ang WALANG gitling sa pag-uulit?", options: ["A. maya-maya", "B. paruparo", "C. kani-kanina", "D. paulit-ulit"], answer: "B. paruparo" },
  { id: 77, section: "GITLING", question: "Alin ang tamang gamit ng gitling sa tambalang salita?", options: ["A. hanap-buhay", "B. hanapbuhay", "C. hanap buhay", "D. hanap_buhay"], answer: "B. hanapbuhay" },
  { id: 78, section: "GITLING", question: "Alin ang tamang gamit ng panlaping maka- + pangngalan?", options: ["A. maka-Diyos", "B. makadiyos", "C. maka diyos", "D. maka_diyos"], answer: "A. maka-Diyos" },
  { id: 79, section: "GITLING", question: "Alin ang tamang isulat?", options: ["A. ika-28 ng Setyembre", "B. ikawalo ng umaga", "C. parehong tama", "D. parehong mali"], answer: "C. parehong tama" },
  { id: 80, section: "GITLING", question: "Alin ang tamang isulat na pangalan?", options: ["A. Gloria Macapagal Arroyo", "B. Gloria Macapagal-Arroyo", "C. Gloria Macapagal_Arroyo", "D. Gloria Macapagal, Arroyo"], answer: "B. Gloria Macapagal-Arroyo" }
];

let currentQuestions = [];
let userScore = 0;
let answeredCount = 0;

document.addEventListener("DOMContentLoaded", () => {
  setupNavigation();
  resetAndShuffleQuiz();

  document.getElementById("reset-quiz-btn").addEventListener("click", () => {
    resetAndShuffleQuiz();
  });
});

// Navigation Handling
function setupNavigation() {
  const navBtns = document.querySelectorAll(".nav-btn");
  const pages = document.querySelectorAll(".page-content");

  navBtns.forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const target = btn.getAttribute("data-target");

      navBtns.forEach(b => b.classList.remove("active"));
      pages.forEach(p => p.classList.remove("active"));

      btn.classList.add("active");
      document.getElementById(target).classList.add("active");

      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });
}

// Utility Function to Shuffle Array
function shuffleArray(array) {
  let cur = array.length, rand;
  let newArr = [...array];
  while (cur !== 0) {
    rand = Math.floor(Math.random() * cur);
    cur--;
    [newArr[cur], newArr[rand]] = [newArr[rand], newArr[cur]];
  }
  return newArr;
}

// Reset and Shuffle Quiz
function resetAndShuffleQuiz() {
  userScore = 0;
  answeredCount = 0;
  updateScoreDisplay();

  // Shuffle Questions and Shuffle Options for each question
  currentQuestions = shuffleArray(rawQuestions).map(q => {
    return {
      ...q,
      options: shuffleArray(q.options)
    };
  });

  renderQuiz();
}

// Render Quiz Questions to DOM
function renderQuiz() {
  const container = document.getElementById("quiz-container");
  container.innerHTML = "";

  currentQuestions.forEach((q, index) => {
    const qCard = document.createElement("div");
    qCard.className = "question-card";

    const qText = document.createElement("div");
    qText.className = "question-text";
    qText.innerText = `${index + 1}. ${q.question}`;
    qCard.appendChild(qText);

    const optionsContainer = document.createElement("div");
    optionsContainer.className = "options-container";

    const feedback = document.createElement("div");
    feedback.className = "feedback-msg";

    q.options.forEach(opt => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.innerText = opt;

      btn.addEventListener("click", () => {
        // Disable all buttons in this question once answered
        const allBtns = optionsContainer.querySelectorAll(".option-btn");
        allBtns.forEach(b => b.disabled = true);

        if (opt === q.answer) {
          btn.classList.add("correct");
          feedback.innerText = "✓ Tama ang iyong sagot!";
          feedback.classList.add("correct-text");
          userScore++;
        } else {
          btn.classList.add("wrong");
          feedback.innerText = `✕ Mali. Ang tamang sagot ay: ${q.answer}`;
          feedback.classList.add("wrong-text");

          // Highlight the correct answer
          allBtns.forEach(b => {
            if (b.innerText === q.answer) {
              b.classList.add("correct");
            }
          });
        }

        answeredCount++;
        updateScoreDisplay();
      });

      optionsContainer.appendChild(btn);
    });

    qCard.appendChild(optionsContainer);
    qCard.appendChild(feedback);
    container.appendChild(qCard);
  });
}

function updateScoreDisplay() {
  const scoreElem = document.getElementById("quiz-score-display");
  scoreElem.innerText = `Iskor: ${userScore} / 80 (Nagsagot: ${answeredCount}/80)`;
}