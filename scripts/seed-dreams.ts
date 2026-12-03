import "dotenv/config";
import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";

const dbUrl = process.env.DATABASE_URL ?? "file:./dev.db";
const adapter = new PrismaLibSql({ url: dbUrl });
const db = new PrismaClient({ adapter });

const categories = [
  { name: "Hayvanlar", slug: "hayvanlar", icon: "🐾", description: "Rüyada görülen hayvanların anlamları: köpek, kedi, yılan, at ve daha fazlası." },
  { name: "İnsanlar", slug: "insanlar", icon: "👤", description: "Rüyada görülen kişilerin anlamları: anne, baba, bebek, ölü ve daha fazlası." },
  { name: "Doğa", slug: "doga", icon: "🌊", description: "Rüyada görülen doğa unsurları: su, ateş, deniz, dağ ve daha fazlası." },
  { name: "Nesneler", slug: "nesneler", icon: "🔑", description: "Rüyada görülen nesnelerin anlamları: ev, para, altın, anahtar ve daha fazlası." },
  { name: "Olaylar", slug: "olaylar", icon: "✈️", description: "Rüyada yaşanan olayların anlamları: uçmak, düşmek, koşmak ve daha fazlası." },
  { name: "Mekanlar", slug: "mekanlar", icon: "🏠", description: "Rüyada görülen mekanların anlamları: ev, okul, cami, mezarlık ve daha fazlası." },
];

const dreams = [
  // HAYVANLAR
  {
    catSlug: "hayvanlar",
    slug: "kopek-gormek",
    title: "Rüyada Köpek Görmek Ne Anlama Gelir?",
    keyword: "köpek",
    summary: "Rüyada köpek görmek genellikle sadık dostluk, koruma ve bağlılığı simgeler. Köpeğin rengi ve davranışı yorumu büyük ölçüde etkiler.",
    generalMeaning: `Rüyada köpek görmek, Türk rüya geleneğinde en sık karşılaşılan sembollerden biridir. Köpek, sadakatin ve bağlılığın simgesidir; bu nedenle çoğunlukla olumlu bir rüya olarak yorumlanır.

Rüyada sevimli, oyuncu bir köpek görmek; hayatınıza güvenilir bir dost ya da yardımsever bir kişinin gireceğine işaret eder. Bu kişi zor günlerinizde yanınızda olacak, sizi koruyacaktır.

Rüyada saldırgan ya da havlayan bir köpek görmek ise dikkatli olunması gereken bir döneme girildiğini, çevrenizde size zarar vermek isteyen birinin olabileceğini anlatır. Isırılmak ise yakın çevrenizdeki birine güvenmemeniz gerektiğine işaret edebilir.`,
    islamicMeaning: `İslami rüya yorumuna göre köpek, aşağılık ve rezil kişileri; özellikle de has düşmanları simgeler. Ancak eve giren uysal bir köpek, eve girip yerleşecek olan düşkün bir kişiyi temsil edebilir.

Bazı alimlere göre ise köpek, hayatın farklı dönemlerinde yanımızda olacak bir dostu ya da çevremizdeki kişileri simgeler. Saldırgan bir köpeği kovmak, kötü niyetli kişileri hayatınızdan uzaklaştırmanın işaretidir.`,
    psychMeaning: `Psikolojik açıdan köpek, içgüdüsel duyguları ve bilinçaltındaki sadakat ihtiyacını temsil eder. Saldırgan bir köpek rüyası, kişinin kendini tehdit altında hissetmesiyle ya da kontrol edemediği dürtülerle yüzleşmesiyle ilişkilendirilir.`,
    positiveSign: true,
  },
  {
    catSlug: "hayvanlar",
    slug: "kedi-gormek",
    title: "Rüyada Kedi Görmek Ne Anlama Gelir?",
    keyword: "kedi",
    summary: "Rüyada kedi görmek bağımsızlık, sezgi ve gizem ile ilişkilendirilir. Beyaz kedi hayır, siyah kedi ise dikkat getirebilir.",
    generalMeaning: `Rüyada kedi görmek, oldukça zengin yorumlara sahip bir rüyadır. Kedi, gizemli ve bağımsız yapısıyla rüyalarda da çok boyutlu anlamlar taşır.

Beyaz kedi görmek, hayatınıza huzur ve bereketin gireceğinin müjdesidir. Sarı ya da turuncu kedi görmek, çevrenizde gizli bir çekişme ya da kıskançlık olduğuna işaret edebilir. Siyah kedi ise dikkatli olunması gereken bir dönemin habercisi olabilir.

Kedi sizi tırmalıyorsa, günlük hayatınızda sizi üzen ya da rahatsız eden biriyle karşılaşabileceğinizi; kedi size sevgi gösteriyorsa ise yakın bir çevrenizden güzel haberler geleceğini anlatır.`,
    islamicMeaning: `İslami yoruma göre rüyada kedi görmek, hırsız ya da gizlice zarar vermeye çalışan birini simgeler. Bazı alimlere göre ise kedi, hastalık sürecinde iyileşmeye ya da geçimini zorluklarla sağlayan birine işaret edebilir.`,
    psychMeaning: `Psikolojik açıdan kedi, bağımsızlık arzusunu ve sezgisel güçleri temsil eder. Kedi rüyaları, kişinin özgürlüğüne olan bağlılığını ya da kontrol edemediği belirsiz bir durumu yansıtabilir.`,
    positiveSign: true,
  },
  {
    catSlug: "hayvanlar",
    slug: "yilan-gormek",
    title: "Rüyada Yılan Görmek Ne Anlama Gelir?",
    keyword: "yılan",
    summary: "Rüyada yılan görmek genellikle dikkat edilmesi gereken bir kişiyi ya da durumu simgeler. Ancak bazı yorumlarda rızık ve şifa anlamı da taşır.",
    generalMeaning: `Rüyada yılan görmek, Türkiye'de en çok merak edilen rüya sembollerinden biridir. Yılan, ikili anlamlar taşır; hem tehlikeyi hem de dönüşümü simgeler.

Küçük bir yılan görmek, hayatınızdaki ufak bir ihaneti ya da sizi gıybet eden birini temsil edebilir. Büyük bir yılan ise güçlü bir düşmanın varlığına ya da önemli bir engele işaret eder.

Yılanın sizi ısırması, bir yakınınızın ya da tanıdığınızın sizi inciteceğine; yılanı öldürmeniz ise düşmanlarınız üzerinde zafer kazanacağınıza yorulur. Yılanın kaçması, tehlikenin geçmekte olduğunu anlatır.`,
    islamicMeaning: `İslami rüya tabirinde yılan, düşmanı simgeler. Özellikle büyük ve korkutucu bir yılan, güçlü ve kinci bir düşmanın varlığına işaret eder. Ancak yılana dönüşmek ya da yılanı evcilleştirmek, düşmanla barışmayı ya da onu bertaraf etmeyi anlatır.`,
    psychMeaning: `Psikolojik açıdan yılan, bilinçaltındaki korkuları, bastırılmış dürtüleri ya da dönüşüm süreçlerini temsil eder. Jung psikolojisinde yılan, güçlü bir dönüşüm sembolüdür.`,
    positiveSign: false,
  },
  {
    catSlug: "hayvanlar",
    slug: "at-gormek",
    title: "Rüyada At Görmek Ne Anlama Gelir?",
    keyword: "at",
    summary: "Rüyada at görmek güç, özgürlük ve başarıyı temsil eder. Beyaz at özellikle şans ve yükseliş anlamı taşır.",
    generalMeaning: `Rüyada at görmek, olumlu anlamlar barındıran güçlü bir semboldür. At, güç, zafer, özgürlük ve yüksek statünün simgesidir.

Beyaz at görmek en müjdeli at rüyalarından biridir; başarı, terfi, iyi haberler ya da hayatınıza girecek güçlü ve iyi kalpli bir kişiyi simgeler. Siyah at, beklenmedik gelişmeleri ve gizem dolu bir dönemi anlatır.

Ata binmek, hedeflerinize ulaşmakta olduğunuzu ve kontrolü elinizde tuttuğunuzu gösterir. Atın sizi üstünden atması ise mevcut planların aksaması ya da bir hayal kırıklığı yaşanabileceğine işaret eder.`,
    islamicMeaning: `İslami yoruma göre at, şeref, güç ve hayırlı rızık kaynağına işaret eder. Rüyada beyaz at görmek, din ve dünya açısından iyiliğe ve bereketli bir döneme delalet eder.`,
    psychMeaning: `Psikolojik açıdan at, özgürlük arzusunu, içgüdüsel enerjileri ve hayatta ilerleme isteğini temsil eder. Atla özdeşleşmek, kişinin gücünü fark etmeye başladığını simgeleyebilir.`,
    positiveSign: true,
  },
  {
    catSlug: "hayvanlar",
    slug: "balik-gormek",
    title: "Rüyada Balık Görmek Ne Anlama Gelir?",
    keyword: "balık",
    summary: "Rüyada balık görmek bolluk, bereket ve rızık müjdesidir. Özellikle canlı balık görmek çok olumlu yorumlanır.",
    generalMeaning: `Rüyada balık görmek, genel olarak olumlu ve hayırlı bir rüya olarak kabul edilir. Balık, bereket, bolluk ve rızık kapılarının açılacağının sembolüdür.

Canlı ve büyük balıklar görmek, büyük kazanımların ya da önemli bir maddi gelişmenin yaklaştığını müjdeler. Küçük balıklar ise daha ufak ama sevindirici gelişmelere işaret eder.

Balık tutmak, aktif çabalar sonucunda başarıya ulaşacağınızı; balık yemek ise elde edilecek kazanımların yakında hayatınıza gireceğini anlatır. Ölü balık görmek ise kaçırılan bir fırsata ya da hayal kırıklığına işaret edebilir.`,
    islamicMeaning: `İslami rüya tabirinde balık, helal rızık, bereket ve hayırlı kazancı simgeler. Büyük balık, büyük kazanç; küçük balık ise küçük kazançlara işaret eder. Suyu bulanık olan bir ortamda balık görmek ise dikkat gerektiren bir döneme işaret edebilir.`,
    psychMeaning: `Psikolojik açıdan balık, bilinçaltının derinlikleri ve duygusal zenginlikleri temsil eder. Su içinde yüzen balıklar, kişinin iç dünyasındaki zenginliklerin keşfedilmeyi beklediğini simgeler.`,
    positiveSign: true,
  },
  {
    catSlug: "hayvanlar",
    slug: "kus-gormek",
    title: "Rüyada Kuş Görmek Ne Anlama Gelir?",
    keyword: "kuş",
    summary: "Rüyada kuş görmek özgürlük, haberler ve ruhsal yükseliş ile ilişkilendirilir. Uçan kuş özellikle müjdelidir.",
    generalMeaning: `Rüyada kuş görmek, genellikle özgürlük, güzel haberler ve ruhsal yükselişin sembolüdür. Kuş, rüyalarda ruhun bir temsilcisi olarak da görülür.

Güzel sesli bir kuş görmek, yakın zamanda güzel haberler alacağınıza; uçan bir kuş, önünüzdeki engelleri aşacağınıza ve özgürlüğünüze kavuşacağınıza işaret eder.

Kafeste kuş görmek ise kendinizi kısıtlanmış ya da hapsolmuş hissedebileceğiniz bir döneme; ölü kuş ise üzücü bir habere ya da kaybedilen bir fırsata işaret edebilir.`,
    islamicMeaning: `İslami yoruma göre kuş, rızık ve güzel haberdir. Kuş tutmak, kazanç elde etmek anlamına gelir. Kuşun elinizden uçup gitmesi, kaçırılan bir fırsat ya da ayrılık olarak yorumlanır.`,
    psychMeaning: `Psikolojik açıdan kuş, özgürlük arzusu, düşüncelerin uçuculuğu ve hedeflere yönelik tutumu temsil eder. Kafesteki kuş ise kısıtlanmış yaratıcılığı ya da bastırılan duygusal ifadeyi simgeler.`,
    positiveSign: true,
  },
  {
    catSlug: "hayvanlar",
    slug: "akrep-gormek",
    title: "Rüyada Akrep Görmek Ne Anlama Gelir?",
    keyword: "akrep",
    summary: "Rüyada akrep görmek genellikle gizli bir düşman, kıskançlık veya dikkat gerektiren bir duruma işaret eder.",
    generalMeaning: `Rüyada akrep görmek, dikkat gerektiren olumsuz bir sembol olarak kabul edilir. Akrep, gizli tehlikelerin ve art niyetli kişilerin sembolüdür.

Akrepin size sokması, yakın çevrenizde size zarar vermeye çalışan birinin varlığına; akrebi ezmek ya da öldürmek ise bu tehlikeli kişi ya da durumun üstesinden geleceğinize işaret eder.

Birden fazla akrep görmek, birden fazla olumsuz ilişki ya da rakiplik durumunu simgeler. Akrebi yakalamak ise düşmanınızı tanıdığınızı ve onun karşısında güçlü olduğunuzu gösterir.`,
    islamicMeaning: `İslami yoruma göre akrep, insanlara zarar veren kötü niyetli kişileri ya da düşmanları simgeler. Akrep tarafından sokulunmak, birisinin dil ya da kalem ile size zarar vereceğine işaret edebilir.`,
    psychMeaning: `Psikolojik açıdan akrep, içimizdeki ya da dışımızdaki tehlikeli ve yıkıcı güçleri sembolize eder. Bu rüya, kendinizi koruma güdünüzün ön plana çıktığını anlatabilir.`,
    positiveSign: false,
  },
  {
    catSlug: "hayvanlar",
    slug: "ari-gormek",
    title: "Rüyada Arı Görmek Ne Anlama Gelir?",
    keyword: "arı",
    summary: "Rüyada arı görmek çalışkanlık, bereket ve toplulukla uyum içinde olmayı simgeler. Arının sokması ise dikkat gerektiren bir uyarıdır.",
    generalMeaning: `Rüyada arı görmek, çalışkanlık ve çabanın karşılığını almanın sembolüdür. Arı, üretkenlik ve topluluk ruhunun temsilcisidir.

Bal yapan arılar görmek, emeklerinizin meyvesini toplayacağınıza ve maddi açıdan bereketli bir döneme gireceğinize işaret eder. Arıların üzerinize üşüşmesi ise hayatınızda çok sayıda küçük sorunla boğuşabileceğinizi anlatır.

Arının sizi sokması, söylenilen bir söz ya da yapılan küçük bir eylem nedeniyle üzüleceğinize; arıları kovan ya da kaçıran biri olarak görünmek ise başkalarının emeğini değersizleştirdiğinize işaret edebilir.`,
    islamicMeaning: `İslami yoruma göre arı, çalışkan, dürüst ve bereketli insanları temsil eder. Arının size bal vermesi, hayırlı ve güzel bir kazanç anlamına gelir.`,
    psychMeaning: `Psikolojik açıdan arı, kolektif çalışmanın, disiplinin ve üretkenliğin sembolüdür. Bu rüya, kişinin toplumsal rolünü ve çalışma hayatını nasıl algıladığını yansıtabilir.`,
    positiveSign: true,
  },

  // İNSANLAR
  {
    catSlug: "insanlar",
    slug: "bebek-gormek",
    title: "Rüyada Bebek Görmek Ne Anlama Gelir?",
    keyword: "bebek",
    summary: "Rüyada bebek görmek yeni başlangıçlar, masumiyet ve hayata dair umut dolu bir dönemi simgeler.",
    generalMeaning: `Rüyada bebek görmek, güzel ve umut verici bir rüya olarak kabul edilir. Bebek, yenilik, masumiyet ve saf bir başlangıcı simgeler.

Sağlıklı ve gülen bir bebek görmek, hayatınıza yeni ve güzel bir şeyin gireceğine, belki de gerçekten bir bebek haberine; kucağınızda bebek taşımak, sorumluluk üstleneceğinize ya da size emanet edilen değerli bir şeye işaret eder.

Ağlayan bir bebek görmek, üstlendiğiniz ya da üstleneceğiniz sorumluluklardan bunaldığınıza ya da dikkat gerektiren bir durumun varlığına işaret edebilir.`,
    islamicMeaning: `İslami yoruma göre bebek görmek, genel olarak hayırlı bir başlangıca, bolluğa ve aile içindeki sevinç haberlerine işaret eder.`,
    psychMeaning: `Psikolojik açıdan bebek, kişinin henüz gelişmekte olan yeni bir yanını ya da hayatındaki yeni bir projeyi ve sorumluluğu simgeler.`,
    positiveSign: true,
  },
  {
    catSlug: "insanlar",
    slug: "olmuş-biri-gormek",
    title: "Rüyada Ölmüş Birini Görmek Ne Anlama Gelir?",
    keyword: "ölmüş biri",
    summary: "Rüyada ölmüş birini görmek genellikle o kişinin anısını ziyaret etmek, bir mesaj almak ya da geçmişle yüzleşmek anlamına gelir.",
    generalMeaning: `Rüyada ölmüş birini görmek, insanlığın en kadim rüya deneyimlerinden biridir ve genellikle derin duygusal anlam taşır.

Ölen kişinin güler yüzlü ve sağlıklı görünmesi, o kişinin ahirette huzurda olduğuna; sizinle konuşması ise bilinçaltınızda o kişiden aldığınız değerlerin ya da sözlerin size rehberlik ettiğine işaret eder.

Ölmüş birinin ağlaması ya da üzgün görünmesi, o kişi için dua edilmesi ya da hayırlı işler yapılması gerektiğini anlatabilir. Ölmüş birinin size bir şey vermesi, bereket ve hayır; sizden bir şey istemesi ise dikkat ve dua gerektiren bir duruma işaret eder.`,
    islamicMeaning: `İslami inanca göre ölülerin rüyaya girmesi, o kişilerin ruhaniyetinin aktif olduğuna ve ziyaret için izin verildiğine işaret edebilir. Ölmüş kişinin güzel görünmesi, ahiretteki iyi haline delalet eder. Bu tür rüyaların ardından Kuran okumak ve dua etmek tavsiye edilir.`,
    psychMeaning: `Psikolojik açıdan ölmüş birini görmek, yas sürecinin bir parçası ya da geçmişle hesaplaşmanın bilinçaltındaki yansımasıdır. Bu rüyalar, o kişiyle tamamlanamayan diyalogların bir devamı olabilir.`,
    positiveSign: true,
  },
  {
    catSlug: "insanlar",
    slug: "dugün-gormek",
    title: "Rüyada Düğün Görmek Ne Anlama Gelir?",
    keyword: "düğün",
    summary: "Rüyada düğün görmek genellikle mutluluk, yeni bir dönem ve hayatınızdaki önemli bir değişikliğe işaret eder.",
    generalMeaning: `Rüyada düğün görmek, olumlu anlamlar taşıyan bir rüyadır. Düğün, birleşmenin, kutlamanın ve yeni bir başlangıcın sembolüdür.

Rüyada kendi düğününüzü görmek, hayatınızda önemli bir karara ya da büyük bir değişime yaklaştığınıza işaret eder. Başkasının düğününde bulunmak ise yakın bir çevrenizde güzel haberlerin ve sevinçlerin yaşanacağına işaret eder.

Düğünde eğlenmek ve dans etmek, önünüzdeki dönemin neşeli ve bereketli geçeceğini; ağlamak ise düğün sevinciyle karışık duyguların yaşanacağını, bazen de önemli bir ayrılığı simgeler.`,
    islamicMeaning: `İslami yoruma göre düğün görmek, genellikle hayırlıdır. Özellikle bayram havasında bir düğün görmek, bolluk ve bereketli bir döneme işaret eder.`,
    psychMeaning: `Psikolojik açıdan düğün, bütünleşme ve taahhüt arzusunu temsil eder. Bu rüya, kişinin hayatında önemli bir karar sürecinde olduğuna işaret edebilir.`,
    positiveSign: true,
  },
  {
    catSlug: "insanlar",
    slug: "hamile-gormek",
    title: "Rüyada Hamile Görmek Ne Anlama Gelir?",
    keyword: "hamile",
    summary: "Rüyada hamile görmek yeni projeleri, yaratıcılığı ve hayatınıza girecek güzel yenilikleri simgeler.",
    generalMeaning: `Rüyada hamile görmek ya da kendinizin hamile olduğunu görmek, bereket, yenilik ve gelişim süreçlerinin simgesidir.

Hamilelik rüyaları çoğunlukla gerçek bir gebelikle ilgili değil; hayatınızdaki yeni bir projenin, hayalin ya da fikrin henüz hayata geçmemiş ama içinizde büyümekte olan bir şeyin işareti olarak yorumlanır.

Tanıdığınız birinin hamile olduğunu görmek, o kişinin hayatında güzel gelişmeler yaşanacağına; erken doğum görmek ise aceleci davranılması konusunda uyarıya işaret eder.`,
    islamicMeaning: `İslami yoruma göre rüyada hamile görmek, bolluğa, berekete ve hayırlı bir habere işaret eder. Özellikle kadınlar için bu rüya, ailede yeni bir bebeğin müjdesi olabilir.`,
    psychMeaning: `Psikolojik açıdan hamilelik rüyası, kişinin içindeki yaratıcı potansiyeli ve yeni bir şeyin doğmak üzere olduğunu temsil eder.`,
    positiveSign: true,
  },

  // DOĞA
  {
    catSlug: "doga",
    slug: "su-gormek",
    title: "Rüyada Su Görmek Ne Anlama Gelir?",
    keyword: "su",
    summary: "Rüyada su görmek hayatın akışını, duygusal durumu ve rızkı simgeler. Temiz su hayır, bulanık su dikkat işaretidir.",
    generalMeaning: `Rüyada su görmek, rüya yorumunun en temel ve köklü sembollerinden biridir. Su, yaşamın kaynağı, rızık ve duyguların temsilcisidir.

Temiz ve berrak su görmek ya da içmek, sağlık, bereket ve duygusal huzuru simgeler. Akan su, hayatın akışında engel olmadığını ve ilerleyeceğinizi gösterir.

Bulanık ya da çamurlu su görmek, kafa karışıklığına, belirsizliğe ya da etrafınızdaki olumsuz etkileşimlere işaret eder. Suda boğulmak, bunaltıcı duygular ya da kontrol edemediğiniz bir durum olduğuna; suyun üzerinde yürümek ise üstün bir başarı ya da olağanüstü bir döneme işaret eder.`,
    islamicMeaning: `İslami yoruma göre temiz su, helal rızık, ilim ve sağlıktır. Soğuk su içmek, günahlardan arınmaya; Kur'an okumak ya da dua etmek de buna benzer bir ruhsal temizliğe işaret eder.`,
    psychMeaning: `Jung psikolojisine göre su, bilinçaltını ve duygusal derinlikleri simgeler. Derin ve sakin su, zengin bir iç dünyayı; taşkın su ise kontrolsüz duyguları temsil eder.`,
    positiveSign: true,
  },
  {
    catSlug: "doga",
    slug: "deniz-gormek",
    title: "Rüyada Deniz Görmek Ne Anlama Gelir?",
    keyword: "deniz",
    summary: "Rüyada deniz görmek sonsuzluk, özgürlük ve derin duygusal dünyayı temsil eder. Sakin deniz huzur, dalgalı deniz meydan okumayı simgeler.",
    generalMeaning: `Rüyada deniz görmek, rüya dünyasının en etkileyici ve çok katmanlı sembollerinden biridir. Deniz; sonsuzluğu, özgürlüğü ve insan duygularının derinliğini temsil eder.

Sakin ve mavi bir deniz görmek, iç huzurunuzu ve hayatın güzel bir seyrinde olduğunuzu anlatır. Dalgalı ve fırtınalı bir deniz, üstesinden gelmeniz gereken zorlu bir dönemin varlığına işaret eder.

Denizde yüzmek ve keyif almak, hayatın sunduğu olanaklardan yararlandığınıza; denizde boğulmak, duygusal bunalım ya da aşırı sorumluluk yüküne işaret edebilir.`,
    islamicMeaning: `İslami rüya yorumunda deniz, güçlü ve büyük bir hükümdar ya da yöneticiyi simgeler. Denizin suyunu içmek ise yöneticinin nimetlerinden ya da devlet olanaklarından yararlanmaya işaret eder.`,
    psychMeaning: `Psikolojik açıdan deniz, kolektif bilinçdışının ve insan psikolojisinin sonsuz derinliklerini temsil eder. Denizin sizi çekmesi, bilinçaltınızın sizi keşfe davet etmesi anlamına gelebilir.`,
    positiveSign: true,
  },
  {
    catSlug: "doga",
    slug: "ates-gormek",
    title: "Rüyada Ateş Görmek Ne Anlama Gelir?",
    keyword: "ateş",
    summary: "Rüyada ateş görmek tutku, dönüşüm ve enerji ile ilişkilendirilir. Kontrollü ateş güç, kontrolsüz ateş tehlike işaretidir.",
    generalMeaning: `Rüyada ateş görmek, hem yıkıcı hem de dönüştürücü bir güç olarak yorumlanır. Ateşin içinde bulunduğu bağlam, yorumu büyük ölçüde etkiler.

Küçük ve kontrollü bir ateş görmek, içinizdeki tutkuyu, kararlılığı ve hayata olan enerjiyi temsil eder. Evinizin ya da etrafınızdaki bir şeyin yanması, kayıp ya da büyük bir değişikliğe; uzaktan bakılan ateş ise mesafeli durmanız gereken bir tehlikeye işaret eder.

Ateşten kaçmak, yoğun bir dönemden uzaklaşma ihtiyacınızı; ateşin içinde olmak ama yanmamak ise büyük bir güce ve dayanıklılığa işaret eder.`,
    islamicMeaning: `İslami yoruma göre ateş görmek, fitne ve bela anlamı taşıyabilir. Ateşin ısıtması ve zarar vermemesi ise rızık ve fayda olarak yorumlanır. Ateşe girmek ve yanmamak, güçlü bir imana işaret edebilir.`,
    psychMeaning: `Psikolojik açıdan ateş, tutku, öfke ve dönüşümü simgeler. Bu rüya, bastırılmış duyguların ya da içinizdeki enerjiyi artık tutamayacağınızın işareti olabilir.`,
    positiveSign: false,
  },
  {
    catSlug: "doga",
    slug: "yagmur-gormek",
    title: "Rüyada Yağmur Görmek Ne Anlama Gelir?",
    keyword: "yağmur",
    summary: "Rüyada yağmur görmek bereket, rahmet ve arınmayı simgeler. Hafif yağmur rahmet, fırtına ise zorluk işaretedir.",
    generalMeaning: `Rüyada yağmur görmek, genel olarak olumlu ve hayırlı bir rüya olarak yorumlanır. Yağmur, rahmet, bereket ve arınmanın sembolüdür.

Hafif ve güzel bir yağmur, içinde bulunulan zorluk döneminin biteceğine ve bereketli bir dönemin geleceğine işaret eder. Yağmurda yürümek ve ıslanmak, hayatın tüm güzelliklerine açık olduğunuzu anlatır.

Şiddetli ve fırtınalı bir yağmur, önünüzdeki zorlu dönemlere ve üstesinden gelinmesi gereken engellere; sel baskını ise kontrolden çıkan duygulara ya da felaket riskine işaret edebilir.`,
    islamicMeaning: `İslami yoruma göre yağmur, her zaman rahmet ve bereketin sembolüdür. Rüyada yağmur görmek, Allah'ın rahmetinin yağacağına ve duaların kabul edileceğine işaret eder.`,
    psychMeaning: `Psikolojik açıdan yağmur, duygusal arınmayı ve birikmiş gerilimlerin salınımını temsil eder. Yağmurda ağlamak ya da sevinmek, kişinin duygusal boşalma ihtiyacını simgeler.`,
    positiveSign: true,
  },

  // NESNELER
  {
    catSlug: "nesneler",
    slug: "altin-gormek",
    title: "Rüyada Altın Görmek Ne Anlama Gelir?",
    keyword: "altın",
    summary: "Rüyada altın görmek maddi bereket, değer ve yükseliş anlamı taşır. Altın bulmak özellikle çok olumlu yorumlanır.",
    generalMeaning: `Rüyada altın görmek, maddi bereket ve değer kazanımının en güçlü sembollerinden biridir. Altın, hem maddi hem de manevi değeri temsil eder.

Altın bulmak ya da almak, beklenmedik bir kazanç ya da önemli bir fırsatın yaklaştığına işaret eder. Altın takmak ya da üzerinizde altın olduğunu görmek, prestij, statü ve sosyal yükselişin sembolüdür.

Altını kaybetmek, önemli bir fırsatı kaçırma ya da maddi bir kayıp yaşama endişesine; altını çaldırmak ise çevrenizdeki birinin güveni suistimal edebileceğine işaret edebilir.`,
    islamicMeaning: `İslami yoruma göre rüyada altın görmek çoğunlukla olumlu bir işarettir; bereket, rızık ve değer anlamı taşır. Bazı alimlere göre ise altın giymek, fitne ve musibete de işaret edebilir.`,
    psychMeaning: `Psikolojik açıdan altın, öz değer ve kişisel potansiyeli temsil eder. Altın bulmak, kişinin içinde keşfedilmeyi bekleyen güçlü yanlarını fark etmesi anlamına gelebilir.`,
    positiveSign: true,
  },
  {
    catSlug: "nesneler",
    slug: "para-gormek",
    title: "Rüyada Para Görmek Ne Anlama Gelir?",
    keyword: "para",
    summary: "Rüyada para görmek güç, güvenlik ve maddi hedeflere ulaşma ile ilişkilendirilir. Bulmak müjde, kaybetmek uyarıdır.",
    generalMeaning: `Rüyada para görmek, maddi güç ve güvenlik duygusunun sembolüdür. Paranın nasıl göründüğü ve ne şekilde kullanıldığı, yorumu belirler.

Para bulmak ya da almak, beklenmedik bir kazanç ya da maddi açıdan rahatlama dönemine işaret eder. Para saymak, gelecek için plan yaptığınıza ya da maddi hedeflerinizi netleştirdiğinize delalet eder.

Para kaybetmek, kayıp endişesi ya da maddi bir güçlük döneminin gelebileceğine; para harcamak ise değer verdiğiniz şeylere yatırım yaptığınızı ya da gereksiz harcamalar konusunda uyarıya işaret edebilir.`,
    islamicMeaning: `İslami yoruma göre rüyada para bulmak ya da almak, rızık kapılarının açılacağının müjdesidir. Ancak haram yollarla elde edilen para, günahı ve üzüntüyü simgeler.`,
    psychMeaning: `Psikolojik açıdan para, güç, özgürlük ve güvenlik ihtiyacını temsil eder. Bu rüya, kişinin maddi kaygılarını ya da refah arzusunu bilinçaltında işlediğini gösterir.`,
    positiveSign: true,
  },
  {
    catSlug: "nesneler",
    slug: "ev-gormek",
    title: "Rüyada Ev Görmek Ne Anlama Gelir?",
    keyword: "ev",
    summary: "Rüyada ev görmek benliği, güvenli alanı ve aile yuvasını simgeler. Güzel bir ev huzur, harap bir ev ise dikkat işaretidir.",
    generalMeaning: `Rüyada ev görmek, psikolojik açıdan en zengin sembollerden biridir. Ev, kişinin kendisini, benliğini ve güvenli alanını temsil eder.

Güzel ve bakımlı bir ev görmek, iç dünyada huzur ve dengeyi; büyük ve lüks bir eve taşınmak ise hayatta önemli bir ilerleme ya da yükselişi simgeler.

Harap ya da eski bir ev görmek, çözüme kavuşturulması gereken bazı iç sorunlara ya da ailevi duruma dikkat çeker. Ev yangını, köklü bir değişimi; evin baskına uğraması ise özel alanın ihlal edilmesine dair kaygıları temsil edebilir.`,
    islamicMeaning: `İslami yoruma göre güzel bir ev görmek, dünya ve ahiret açısından iyiliğe ve bereketli bir aile hayatına işaret eder. Ev satın almak, hayırlı bir döneme; evi kaybetmek ise üzüntü ve sıkıntıya işaret edebilir.`,
    psychMeaning: `Psikolojik açıdan ev, kişinin benliğinin ve iç dünyasının haritasıdır. Farklı odalar, kişiliğin farklı yönlerini; bodrum kat ise bilinçaltını temsil eder.`,
    positiveSign: true,
  },
  {
    catSlug: "nesneler",
    slug: "anahtar-gormek",
    title: "Rüyada Anahtar Görmek Ne Anlama Gelir?",
    keyword: "anahtar",
    summary: "Rüyada anahtar görmek çözüm, fırsat ve yeni kapıların açılmasını simgeler. Anahtar bulmak özellikle müjdelidir.",
    generalMeaning: `Rüyada anahtar görmek, fırsatlar ve çözümlerin sembolüdür. Anahtar, kapıları açan; dolayısıyla yeni olanakları ve çıkış yollarını temsil eder.

Anahtar bulmak, uzun süredir çözüm aradığınız bir sorunun cevabını bulacağınıza ya da yeni ve güzel bir fırsatın önünüzde açılacağına işaret eder. Anahtarı kaybetmek ise bir fırsatı kaçırabileceğinize ya da erişemediğiniz bir alana duyulan hayal kırıklığına işaret edebilir.

Kapı açmak için anahtar kullanmak, hedeflerinize ulaşmak için doğru adımı attığınızı; anahtarı vermek ise başkalarına güven ya da sorumluluk devretmek anlamına gelebilir.`,
    islamicMeaning: `İslami yorumda anahtar, ilim, bilgelik ve gizli sırlara erişimin sembolüdür. Rüyada anahtar verilmesi ya da alınması, önemli bir emanet ya da sorumlulukla ilişkilendirilir.`,
    psychMeaning: `Psikolojik açıdan anahtar, bilinçaltında kilitli kalan anıları ya da çözülmemiş sorunları temsil eder. Bu rüya, o kilit noktanın artık açılmaya hazır olduğuna işaret edebilir.`,
    positiveSign: true,
  },

  // OLAYLAR
  {
    catSlug: "olaylar",
    slug: "ucmak-gormek",
    title: "Rüyada Uçmak Ne Anlama Gelir?",
    keyword: "uçmak",
    summary: "Rüyada uçmak özgürlük, ilham ve sınırları aşma arzusunu simgeler. En olumlu rüyalardan biridir.",
    generalMeaning: `Rüyada uçmak, insanların en sık gördüğü ve en keyifli rüya deneyimlerinden biridir. Uçmak, özgürlük, coşku ve sınırları aşma arzusunun en güçlü simgesidir.

Kolayca ve keyifle uçmak, hayatınızda büyük bir özgürlük ve hafiflik dönemine girdiğinizi; hedeflerinize doğru hızla ilerlediğinizi anlatır. Yükseklerde uçmak, hırsınızın ve hedeflerinizin sınır tanımadığını gösterir.

Uçmaya çalışıp düşmek ya da uçmakta zorlanmak, kendinizi engelleyen iç ya da dış faktörlerin farkına varmanız gerektiğine işaret eder. Başkalarının üzerinde uçmak ise perspektif kazandığınızı ve olaylara yukarıdan bakabildiğinizi simgeler.`,
    islamicMeaning: `İslami yoruma göre rüyada uçmak, seyahat, yükseliş ve hayırlı bir gelişmeye işaret edebilir. Melekler gibi uçmak ise manevi yükselişin işareti olarak değerlendirilebilir.`,
    psychMeaning: `Psikolojik açıdan uçmak, kişinin günlük hayatın kısıtlamalarından sıyrılma ve daha yüksek bir perspektif kazanma arzusunu yansıtır. Bu rüyalar genellikle özgüven ve başarı duygularıyla ilişkilendirilir.`,
    positiveSign: true,
  },
  {
    catSlug: "olaylar",
    slug: "dusmek-gormek",
    title: "Rüyada Düşmek Ne Anlama Gelir?",
    keyword: "düşmek",
    summary: "Rüyada düşmek kontrol kaybı, güvensizlik veya stres dönemlerine işaret edebilir. Çok yaygın ve genellikle ciddi bir anlam taşımaz.",
    generalMeaning: `Rüyada düşmek, insanların en sık yaşadığı rüya deneyimlerinden biridir. Bu rüya genellikle belirli bir kaygı ya da stres döneminde yoğunlaşır.

Yüksekten düşmek, kontrolü kaybetme korkusunu ya da hayatınızdaki kararsız bir dönemi yansıtır. Düşmek ve uyandığınızda kendinizi sarsılmış hissetmek, bilinçaltınızın sizi uyardığına işaret edebilir.

Düşerken korkmamak ya da düşüşü keyifle yaşamak ise duruma hakimiyet ve cesaret anlamı taşır. Suya düşmek, duygusal bir değişim dönemine; yumşak bir yere düşmek ise yardım alacağınıza işaret edebilir.`,
    islamicMeaning: `İslami yoruma göre rüyada düşmek çoğunlukla olumlu değildir; mevki kaybı ya da yaşanan bir başarısızlığa işaret edebilir. Ancak düştükten sonra ayağa kalkmak, bu durumun geçici olduğunu ve yeniden toparlanacağınızı gösterir.`,
    psychMeaning: `Psikolojik açıdan düşme rüyaları, stres ve kaygının bilinçaltındaki yansımasıdır. Genellikle iş, ilişki ya da sağlık konusundaki belirsizlik dönemlerinde artar.`,
    positiveSign: false,
  },
  {
    catSlug: "olaylar",
    slug: "dis-dokulmesi",
    title: "Rüyada Diş Dökülmesi Ne Anlama Gelir?",
    keyword: "diş dökülmesi",
    summary: "Rüyada diş dökülmesi kayıp, korku ya da yaşanan değişimlere karşı duyulan endişeyi simgeler. Çok yaygın bir kaygı rüyasıdır.",
    generalMeaning: `Rüyada dişlerin dökülmesi ya da çürümesi, dünyanın dört bir yanında insanların en sık gördüğü rüyalardan biridir. Bu rüyanın birçok yorumu bulunsa da genellikle kaybetme korkusu ile ilişkilendirilir.

Dişin ağrısız dökülmesi, yakın çevrenizden birisinin vefat edebileceğine; ağrılı dökülmesi ise stres ve baskı altında olduğunuza işaret edebilir. Tüm dişlerin dökülmesi, köklü bir değişim ya da kontrolsüz bir kayıp dönemine işaret eder.

Dişin yeniden çıkması ya da doldurulması, geçici bir kaybın ardından toparlanmaya ya da sorunu çözmeye işaret eder.`,
    islamicMeaning: `İslami yoruma göre dişlerin dökülmesi, ehl-i beyt'ten ya da akrabalardan birinin vefat edeceğine işaret edebilir. Bazı alimlere göre ise borç ya da maddi sıkıntıları simgeler. Dişin avucuna düşmesi, o kişiden fayda görme olarak yorumlanır.`,
    psychMeaning: `Psikolojik açıdan diş dökülmesi, öz imaj kaygısını ve güzellik ya da gençlikle ilgili tedirginliği temsil eder. Stresli dönemlerde bu rüya sıklıkla görülür.`,
    positiveSign: false,
  },
  {
    catSlug: "olaylar",
    slug: "kosumak-gormek",
    title: "Rüyada Koşmak Ne Anlama Gelir?",
    keyword: "koşmak",
    summary: "Rüyada koşmak harekete geçme, kaçış ya da hırslı bir dönemin sembolüdür. Koşmanın amacı yorumu belirler.",
    generalMeaning: `Rüyada koşmak, hem olumlu hem de olumsuz bağlamlarda karşımıza çıkabilen dinamik bir semboldür.

Hızla ve keyifle koşmak, enerjik, kararlı ve hedeflerinize odaklanmış olduğunuzu; başarıya koştuğunuzu simgeler. Bir şeyden kaçar gibi koşmak ise yüzleşmekten kaçındığınız bir durum ya da sizi zorlayan bir kaygı olduğuna işaret eder.

Koşmak isteyip bacaklarınızın tutmaması, yoğun stres dönemlerinde ya da kendinizi yetersiz hissettiğinizde görülen çok yaygın bir rüyadır. Grup halinde koşmak ise toplulukla hareket etme ihtiyacını ve dayanışmayı simgeler.`,
    islamicMeaning: `İslami yorumda hızla koşmak, hayırlı bir iş için harekete geçme ve hedefe ulaşma olarak yorumlanır. Korku ile kaçmak ise sıkıntı ve zorluktan uzaklaşma ihtiyacının işaretidir.`,
    psychMeaning: `Psikolojik açıdan koşmak, kişinin motivasyonunu ya da kaçış dürtüsünü yansıtır. Yavaş koşmak, fırsatları kaçırma korkusunu; hızlı koşmak ise kararlılığı temsil eder.`,
    positiveSign: true,
  },

  // MEKANLAR
  {
    catSlug: "mekanlar",
    slug: "okul-gormek",
    title: "Rüyada Okul Görmek Ne Anlama Gelir?",
    keyword: "okul",
    summary: "Rüyada okul görmek öğrenme, gelişim ve sınanma dönemlerini simgeler. Sınav kaygısı rüyaları çok yaygındır.",
    generalMeaning: `Rüyada okul görmek, kişisel gelişim ve öğrenme süreçleriyle yakından ilişkilidir. Bu rüyalar genellikle yetişkinler tarafından da görülür.

Eski okulunuzu rüyada görmek, geçmişte öğrendiğiniz ya da öğrenemediğiniz bir derse ya da hayat tecrübesine gönderme yapar. Sınav olmak ve hazırsız hissetmek, günlük hayatınızdaki değerlendirilme kaygısının yansımasıdır.

Okul arkadaşlarıyla yeniden bir arada olmak, o dönemde edinilen değerlere ve ilişkilere duyulan özlemi ya da yeniden hayatınıza girecek birine işaret eder.`,
    islamicMeaning: `İslami yoruma göre okul ya da medrese görmek, ilim, irfan ve bilgiye olan özlemi ya da öğrenme döneminin önemli olduğunu hatırlatır.`,
    psychMeaning: `Psikolojik açıdan okul rüyaları, değerlendirilme, başarısızlık korkusu ve sosyal uyum kaygısını yansıtır. Bu rüya, kişinin kendi yeterliliğini sorguladığı dönemlerde sıkça görülür.`,
    positiveSign: true,
  },
  {
    catSlug: "mekanlar",
    slug: "cami-gormek",
    title: "Rüyada Cami Görmek Ne Anlama Gelir?",
    keyword: "cami",
    summary: "Rüyada cami görmek huzur, ibadet ve manevi arınmayı simgeler. Çok olumlu ve hayırlı bir rüyadır.",
    generalMeaning: `Rüyada cami görmek, en hayırlı ve olumlu rüya sembollerinden biridir. Cami, ibadet, huzur ve Allah'a yakınlığın simgesidir.

Camiye girmek ya da içinde olmak, manevi açıdan sağlam bir temele sahip olduğunuzu ve iç huzurunuzu bulduğunuzu anlatır. Camide namaz kılmak, dualarınızın kabul edileceğine ve hayırlı bir döneme girileceğine işaret eder.

Caminin yıkık ya da harap halde olması, manevi ihmal ya da toplumsal bir çöküşün uyarısı olarak değerlendirilebilir.`,
    islamicMeaning: `İslami yorumda cami görmek, ihlas, takva ve hayırlı amel işaretidir. Rüyada camide ibadet etmek, hac ya da umre ile de ilişkilendirilebilir. Camiye koşarak gitmek, kurtulmak istenen bir günahtan arınmayı temsil edebilir.`,
    psychMeaning: `Psikolojik açıdan cami, manevi bir sığınak ve yüksek değerlere yönelme arzusunu temsil eder. Bu rüya, kişinin anlam arayışında olduğunu gösterebilir.`,
    positiveSign: true,
  },
  {
    catSlug: "mekanlar",
    slug: "mezarlik-gormek",
    title: "Rüyada Mezarlık Görmek Ne Anlama Gelir?",
    keyword: "mezarlık",
    summary: "Rüyada mezarlık görmek ölüm korkusu ya da geçmişle hesaplaşmayı değil, genellikle dönüşüm ve dinginliği simgeler.",
    generalMeaning: `Rüyada mezarlık görmek korkutucu gelse de genellikle doğrudan ölümle değil, dönüşüm ve yenilenmeyle ilgilidir.

Huzurlu bir mezarlıkta yürümek, geçmişle barışmanın ve bırakmayı öğrenmenin zamanının geldiğini anlatır. Mezarlıkta bir tanıdığın mezarını görmek, o kişi için dua edilmesi gerektiğine ya da o kişinin anısının yaşatılmasına işaret edebilir.

Mezarlıkta kaybolmak, geçmişin baskısından kurtulamama ya da bırakamadığınız şeylere olan takıntıyı simgeler. Yeni bir mezar kazmak ise köklü bir değişimin ya da eski bir alışkanlığın sona ereceğinin işareti olabilir.`,
    islamicMeaning: `İslami yoruma göre mezarlık ziyareti, ahireti hatırlatır ve ölüme hazırlık yapılması gerektiğine işaret eder. Mezarlıkta dua etmek, vefat eden yakınları için hayır yapma isteğini yansıtır.`,
    psychMeaning: `Psikolojik açıdan mezarlık, bitirilmiş ilişkileri, geçmişe duyulan özlemi ya da kişinin ölüm korkusuyla yüzleşme sürecini temsil eder.`,
    positiveSign: true,
  },
];

async function main() {
  console.log("Eski veri temizleniyor...");
  await db.dream.deleteMany();
  await db.dreamCategory.deleteMany();
  await db.horoscope.deleteMany();

  console.log("Kategoriler oluşturuluyor...");
  const catMap: Record<string, string> = {};
  for (const cat of categories) {
    const created = await db.dreamCategory.create({ data: cat });
    catMap[cat.slug] = created.id;
  }

  console.log(`${dreams.length} rüya tabiri ekleniyor...`);
  for (const dream of dreams) {
    const { catSlug, ...rest } = dream;
    await db.dream.create({
      data: { ...rest, categoryId: catMap[catSlug] },
    });
  }

  console.log("Burç içerikleri ekleniyor...");
  await db.horoscope.createMany({
    data: [
      {
        sign: "koc",
        slug: "koc-kisilik",
        title: "Koç Burcu Kişilik Özellikleri",
        category: "kisilik",
        content: `Koç burcu (21 Mart – 19 Nisan), Zodyak'ın ilk burcudur ve ateş elementi tarafından yönetilir. Mars'ın etkisi altında olan Koç, doğası gereği liderdir.

Koç burçları enerjik, cesur ve girişimcidir. Bir fikir kafalarına yattığında hiç vakit kaybetmeden harekete geçerler. Bu kararlılık onları mükemmel liderler yapar; ancak aynı zamanda sabırsız ve düşünmeden hareket eden biri olarak da görülmelerine yol açabilir.

İçtenlik ve dürüstlük, Koç'un temel değerleri arasındadır. Söylediklerini açıkça söyler, duygularını saklamaz. Bu özellik zaman zaman diplomatik olmayan bir üsluba dönüşebilir.

Rekabetçi ruhları sayesinde spor ve iş dünyasında başarılı olurlar. Meydan okumaları sever; zorluklarla dolu bir hayat, onlar için rutinden çok daha heyecan vericidir.`,
      },
      {
        sign: "koc",
        slug: "koc-ask",
        title: "Koç Burcu Aşk ve İlişkiler",
        category: "ask",
        content: `Koç burcu aşkta da ateşli ve tutkulu yaklaşımıyla öne çıkar. Sevdiği kişinin peşinden gitmeyi sever ve romantik ilişkilere büyük bir coşkuyla dahil olur.

İlişkinin başlarında son derece büyüleyici ve ilgi çekici olan Koç, zaman içinde rutine girdiğinde heyecanını kaybedebilir. Bu nedenle ilişkide canlılığı korumak önemlidir.

Koç burçları eşlerinden dürüstlük ve bağımsızlık bekler. Kendileri gibi özgür ruhlu, kendi hayatı olan birini tercih ederler. Kıskançlık ve sahiplenme, onları bunaltır.

En uyumlu oldukları burçlar genellikle Yay ve Aslan'dır; her ikisi de Koç'un enerjisini anlayan ateş burçlarıdır. Hava burçları da iyi bir denge sağlayabilir.`,
      },
    ],
  });

  console.log("✅ Seed tamamlandı!");
  console.log(`  ${categories.length} kategori`);
  console.log(`  ${dreams.length} rüya tabiri`);
  console.log(`  2 burç içeriği`);
}

main()
  .catch((e) => { console.error(e); process.exit(1); })
  .finally(() => db.$disconnect());
