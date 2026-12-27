import { requireUser } from "@/lib/admin/auth";
import { PageTitle } from "@/components/admin/ui";

export const instant = false;

export const metadata = { title: "Qoʻllanma" };

const steps = [
  "Chapdagi menyudan boʻlimni tanlang (telefonda menyu yuqorida, uni yonga suring).",
  "Kerakli joyni oʻzgartiring.",
  "“Saqlash” tugmasini bosing va “Saqlandi” degan yozuvni kuting.",
  "“Saytda koʻrish”ni bosib, natijani tekshiring. Oʻzgarish bir necha soniyada chiqadi.",
];

const sections = [
  ["/admin/yangiliklar", "Yangiliklar", "Sana, tur, kamida bitta surat, sarlavha va matn kerak. Roʻyxatda birinchi surat chiqadi. Sport musobaqasi haqida yozsangiz, turini “Sport” qiling: yangilik Sport boʻlimida ham koʻrinadi."],
  ["/admin/qabul", "Yoʻnalishlar va qabul", "Qabul kunlari, oʻrinlar va fanlar. Qabul tugagach, “Qabul eʼlon qilingan” belgisini olib tashlang."],
  ["/admin/bitiruvchilar", "Bitiruvchilar", "Ism-familiya, yil va qayerga oʻqishga kirgani."],
  ["/admin/talim-sifati", "Taʼlim sifati", "Toʻrtta blokning nomi va matni."],
  ["/admin/onlayn-talim", "Onlayn taʼlim", "Har bir fan uchun Telegram kanal havolasi. Havola yozilmagan fan saytda havolasiz turadi."],
  ["/admin/rahbariyat", "Rahbariyat", "Rahbarning surati, lavozimi, telefoni va qabul kunlari."],
  ["/admin/kafedralar", "Kafedralar", "Oʻqituvchini qoʻshish, maʼlumotini yangilash yoki roʻyxatdan oʻchirish."],
  ["/admin/yutuqlar", "Yutuqlar", "Olimpiada gʻoliblari, sertifikatlar, sport suratlari va raqamlar."],
  ["/admin/galereya", "Galereya", "Avval surat boʻlimini tanlang, keyin suratlarni yuklang. Bir nechtasini birdan tanlash mumkin."],
  ["/admin/bosh-sahifa", "Bosh sahifa", "Bosh sahifadagi matnlar, raqamlar, eʼlonlar va “Litsey haqida”. Raqam matn ichida ham yozilgan boʻlsa, matnni ham tuzating."],
  ["/admin/bolimlar", "Menyu boʻlimlari", "Menyuga yangi boʻlim qoʻshish: nomi, matni va suratlari. Boʻlim menyuda alohida turishi yoki boshqa boʻlim ichida ochilishi mumkin. Saytning asl boʻlimlari bu yerdan oʻchirilmaydi."],
  ["/admin/aloqa", "Aloqa va menyu", "Telefon, manzil, ijtimoiy tarmoqlar va menyu nomlari. Manzilni toʻrtala tilda ham oʻzgartiring."],
];

const rules = [
  "Olimpiada bayonnomasi, diplom, pasport va boshqa hujjatlarning nusxasini yuklamang: ularda shaxsiy maʼlumotlar bor.",
  "Login va parolingizni hech kimga bermang. Har bir oʻzgarish yonida uni qilgan odamning ismi turadi.",
  "Boshqa odamning kompyuterida ishlasangiz, oxirida “Chiqish”ni bosing.",
];

function Part({ title, children }) {
  return (
    <section className="mt-10 max-w-2xl first-of-type:mt-0">
      <h2 className="mb-3 font-display text-2xl font-bold">{title}</h2>
      <div className="space-y-3 leading-relaxed">{children}</div>
    </section>
  );
}

export default async function GuidePage() {
  await requireUser();
  return (
    <>
      <PageTitle title="Qoʻllanma" text="Saytni tahrirlash boʻyicha qisqa yoʻriqnoma." />
      <Part title="Ish tartibi">
        <ol className="list-decimal space-y-2 pl-6">{steps.map((x) => <li key={x}>{x}</li>)}</ol>
        <p>Saqlamasdan sahifadan chiqsangiz, yozganlaringiz yoʻqoladi.</p>
      </Part>
      <Part title="Toʻrt til">
        <p>Matnlar ustida Oʻzbekcha, Ruscha, Inglizcha va Xitoycha yorliqlari bor. Oʻzbekchasini albatta yozing, qolganlarini tarjima qilib kiriting. Tarjima yozilmasa, saytning shu tilida oʻzbekcha matn chiqadi.</p>
        <p>Oʻzbekcha matnni oʻzgartirsangiz, tarjimalarni ham yangilang: ular oʻzi oʻzgarmaydi.</p>
      </Part>
      <Part title="Suratlar">
        <p>Suratni telefondan yoki kompyuterdan yuklash mumkin, u oʻzi kichrayadi. Surat toʻliq yuklanguncha kuting, keyin “Saqlash”ni bosing. Tiniq va yorugʻ suratlarni tanlang.</p>
      </Part>
      <Part title="Boʻlimlar">
        <dl className="divide-y divide-navy-900/10 border-y border-navy-900/10">
          {sections.map(([href, title, text]) => (
            <div key={href} className="py-4">
              <dt><a href={href} className="font-bold text-brand-blue hover:underline">{title}</a></dt>
              <dd className="mt-1">{text}</dd>
            </div>
          ))}
        </dl>
      </Part>
      <Part title="Xato qilib qoʻysangiz">
        <p><a href="/admin/tarix" className="font-semibold text-brand-blue hover:underline">Oʻzgarishlar tarixi</a>ni oching. U yerda “Bekor qilish” oxirgi oʻzgarishni qaytaradi, “Oʻchirilganlar” yorligʻida esa oʻchirilgan maʼlumotni tiklash mumkin.</p>
        <p>“Bu maʼlumotni hozirgina boshqa xodim oʻzgartirdi” degan yozuv chiqsa, sahifani yangilab, oʻzgarishni qayta kiriting.</p>
      </Part>
      <Part title="Parol">
        <p>Parolni <a href="/admin/parol" className="font-semibold text-brand-blue hover:underline">Parol</a> boʻlimida oʻzgartirasiz. Parolni unutsangiz, hamkasbingizdan yangi havola soʻrang: u “Xodimlar” boʻlimida “Parolni tiklash havolasi”ni bosadi.</p>
      </Part>
      <Part title="Yangi xodim qoʻshish">
        <p><a href="/admin/xodimlar" className="font-semibold text-brand-blue hover:underline">Xodimlar</a> boʻlimida ismini yozib, “Havola yaratish”ni bosing va havolani faqat shu xodimning oʻziga yuboring. U login va parolni oʻzi tanlaydi. Havola 7 kun va bir marta ishlaydi.</p>
        <p>Xodim ishdan ketsa, uning yonidagi “Kirishni yopish”ni bosing.</p>
      </Part>
      <Part title="Esda tuting">
        <ul className="list-disc space-y-2 pl-6">{rules.map((x) => <li key={x}>{x}</li>)}</ul>
      </Part>
    </>
  );
}
