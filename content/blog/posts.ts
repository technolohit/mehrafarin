import type { BlogPostRecord, BlogPostSlug } from "./types";

/**
 * Editorial posts — orientation and process only.
 * No condition landers, outcome guarantees, or invented credentials.
 */
export const blogPosts: BlogPostRecord[] = [
  {
    slug: "starting-online-therapy-in-persian",
    publishedAt: "2026-10-05",
    image: {
      src: "/images/Blogs/Starting.webp",
      alt: {
        fa: "فضایی آرام برای آغاز روان‌درمانی آنلاین به زبان فارسی",
        en: "A calm setting for beginning online psychotherapy in Persian",
      },
    },
    fa: {
      title: "شروع روان‌درمانی آنلاین به زبان فارسی",
      description:
        "چگونه می‌توان گفت‌وگوی اولیه برای روان‌درمانی آنلاین به زبان فارسی را آغاز کرد؛ از پیام اول تا چارچوب جلسات، داخل یا خارج از ایران.",
      excerpt:
        "اگر به فکر شروع جلسات آنلاین هستید، معمولاً یک پیام کوتاه کافی است. این نوشتار شکل شروع و چارچوب جلسه را روشن می‌کند.",
      sections: [
        {
          paragraphs: [
            "پیش از نوشتن اولین پیام، خیلی‌ها مردد می‌مانند که چه بگویند و از کجا شروع کنند. جلسات آنلاین و به زبان فارسی برگزار می‌شود؛ چه در ایران باشید چه خارج از ایران.",
          ],
        },
        {
          title: "پیام اول می‌تواند کوتاه باشد",
          paragraphs: [
            "برای شروع معمولاً چند خط کافی است: نام، راه ارتباطی ترجیحی، و یک اشارهٔ کوتاه به دلیلی که باعث نوشتن شده. شرح مفصل در همان پیام اول لازم نیست. اگر ادامه مناسب باشد، جزئیات در گفت‌وگوی بعدی پیش می‌آید.",
            "راه‌های تماس، ایمیل و تلگرام است. جزئیات در صفحهٔ تماس آمده است.",
          ],
        },
        {
          title: "جلسات چه شکلی دارند",
          paragraphs: [
            "پس از تماس اولیه، اگر ادامه مناسب باشد، جلسات منظم آنلاین شروع می‌شود. هر جلسه معمولاً حدود چهل‌و‌پنج دقیقه است.",
            "زبان جلسات فارسی است. صفحه‌های انگلیسی سایت برای اطلاع‌رسانی است و درمان به زبان انگلیسی برگزار نمی‌شود. زندگی در ایران یا خارج از ایران این چارچوب را عوض نمی‌کند.",
          ],
        },
        {
          title: "آنچه از پیش معلوم نیست",
          paragraphs: [
            "روان‌درمانی برای هر نفر مسیر یکسانی ندارد و نتیجه‌اش از قبل تضمین نمی‌شود. اگر آمادگی شروع گفت‌وگو هست، می‌توان مسیر کلی را در صفحهٔ فرآیند خواند یا مستقیم پیام فرستاد.",
          ],
        },
      ],
      cta: {
        template:
          "{{process}} را ببینید، یا از {{contact}} پیام بفرستید.",
        labels: {
          process: "فرآیند",
          contact: "تماس",
        },
      },
    },
    en: {
      title: "Starting online psychotherapy in Persian",
      description:
        "How a first message and early conversation can begin for online psychotherapy in Persian, from Iran or abroad.",
      excerpt:
        "If you are considering online sessions, a short first message is usually enough. What follows is where to begin and what a session looks like.",
      sections: [
        {
          paragraphs: [
            "Before writing a first message, many people hesitate over what to say and where to begin. Sessions are held online and in Persian, whether you live in Iran or abroad.",
          ],
        },
        {
          title: "A short first message is enough",
          paragraphs: [
            "A few lines are usually enough to begin: your name, a preferred way to reply, and a brief note about what brought you to write. A detailed account is not needed in that first message. If continuing makes sense, more can follow in the next conversation.",
            "Contact channels are email and Telegram. Details are on the Contact page.",
          ],
        },
        {
          title: "What the sessions look like",
          paragraphs: [
            "After first contact, if continuing is suitable, regular online sessions begin. A session usually lasts about 45 minutes.",
            "Therapy is conducted in Persian. The English pages are for information, and therapy is not offered in English. Living in Iran or abroad does not change that frame.",
          ],
        },
        {
          title: "What cannot be known in advance",
          paragraphs: [
            "Psychotherapy does not follow the same path for everyone, and an outcome cannot be guaranteed beforehand. If you are ready to begin a conversation, you can read the Process page or write directly.",
          ],
        },
      ],
      cta: {
        template: "See {{process}} for how work typically begins, or go to {{contact}}.",
        labels: {
          process: "Process",
          contact: "Contact",
        },
      },
    },
  },
  {
    slug: "analytical-psychotherapy",
    publishedAt: "2026-10-05",
    image: {
      src: "/images/Blogs/analytical.webp",
      alt: {
        fa: "تصویری انتزاعی از جهت‌گیری تحلیلی در روان‌درمانی",
        en: "An abstract visual for analytical psychotherapy orientation",
      },
    },
    fa: {
      title: "روان‌درمانی با رویکرد تحلیلی چیست؟",
      description:
        "توضیحی روشن دربارهٔ رویکرد تحلیلی در جلسات روان‌درمانی.",
      excerpt:
        "رویکرد تحلیلی یعنی شنیدن دقیق‌تر تجربه، رابطه، و آنچه در گفت‌وگو تکرار می‌شود.",
      sections: [
        {
          paragraphs: [
            "در روان‌درمانی با رویکرد تحلیلی، اصل کار گوش دادن است: به تجربهٔ درونی، به الگوهایی که تکرار می‌شوند، و به آنچه در گفتار و در رابطهٔ درمانی آشکار می‌شود.",
            "واژه‌هایی مثل رویکرد تحلیلی، روان‌پویشی، روانکاوانه و لاکانی جهت این کار را نشان می‌دهند.",
          ],
        },
        {
          title: "توجه معمولاً به کجا می‌رود",
          paragraphs: [
            "در این فضا، کار اغلب از توصیهٔ فوری فراتر می‌رود. ممکن است مهم شود یک موقعیت برای فرد چه معنایی دارد، چه چیزی در رابطه‌ها یا انتخاب‌ها تکرار می‌شود، یا گفتن و نگفتن در جلسه چه چیزی را نشان می‌دهد.",
            "فضا می‌تواند آرام و دقیق باشد. تجربه با حوصله شنیده می‌شود و خیلی زود به چند توصیهٔ آماده تبدیل نمی‌شود.",
          ],
        },
        {
          title: "برای چه کسانی ممکن است معنا داشته باشد",
          paragraphs: [
            "جلسات برای بزرگسالان و زوج‌هاست؛ داخل ایران یا خارج از ایران. اگر کسی بخواهد تجربهٔ خود و رابطه‌اش را عمیق‌تر بفهمد، این رویکرد ممکن است برایش آشنا به نظر برسد. مناسب بودن آن در گفت‌وگوی واقعی روشن‌تر می‌شود.",
          ],
        },
        {
          title: "حد کار",
          paragraphs: [
            "هیچ رویکردی برای همه مناسب نیست و هیچ نوشتاری جای گفت‌وگوی فردی را نمی‌گیرد. نتیجه هم از پیش تضمین نمی‌شود. برای آشنایی بیشتر، صفحهٔ درباره و خدمات کافی است.",
          ],
        },
      ],
      cta: {
        template:
          "برای آشنایی بیشتر {{about}} را ببینید، یا {{services}} را مرور کنید.",
        labels: {
          about: "درباره",
          services: "خدمات",
        },
      },
    },
    en: {
      title: "What does analytical psychotherapy mean here?",
      description:
        "A clear explanation of analytical orientation in the sessions.",
      excerpt:
        "Analytical orientation means listening more carefully to experience, relationship, and what repeats in conversation.",
      sections: [
        {
          paragraphs: [
            "In psychotherapy with an analytical orientation, the main work is listening: to inner experience, to patterns that repeat, and to what becomes clear in speech and in the therapeutic relationship.",
            "Words such as analytical, psychodynamic, psychoanalytic, and Lacanian show the direction of the work.",
          ],
        },
        {
          title: "Where attention usually goes",
          paragraphs: [
            "In this setting, the work often goes beyond immediate advice. What a situation means for someone may matter, or what repeats in relationships and choices, or what speaking and not speaking reveal in the session.",
            "The atmosphere can be calm and precise. Experience is heard with care, without being turned too quickly into ready-made tips.",
          ],
        },
        {
          title: "Who this may speak to",
          paragraphs: [
            "Sessions are for adults and couples, in Iran and abroad. Someone who wants to understand their experience and relationships more carefully may find this orientation familiar. Whether it fits becomes clearer in an actual conversation.",
          ],
        },
        {
          title: "The limit of the work",
          paragraphs: [
            "No approach suits everyone, and no article replaces an individual conversation. An outcome is not guaranteed in advance. The About and Services pages are enough for a next step.",
          ],
        },
      ],
      cta: {
        template: "Learn more on the {{about}} page, or review {{services}}.",
        labels: {
          about: "About",
          services: "Services",
        },
      },
    },
  },
  {
    slug: "consultation-and-analytical-work",
    publishedAt: "2026-10-05",
    image: {
      src: "/images/Blogs/Consultation.webp",
      alt: {
        fa: "تصویری برای تفاوت مشاوره و کار تحلیلی",
        en: "A visual for consultation and analytical work",
      },
    },
    fa: {
      title: "تفاوت مشاوره روان‌شناختی و کار تحلیلی",
      description:
        "توضیح تفاوت میان مشاورهٔ روان‌شناختی و روان‌درمانی با رویکرد تحلیلی؛ برای انتخاب واقع‌بینانه‌تر مسیر تماس.",
      excerpt:
        "مشاوره و کار تحلیلی شبیه‌اند، اما شکل گفت‌وگو و انتظار از آن یکی نیست.",
      sections: [
        {
          paragraphs: [
            "مشاورهٔ روان‌شناختی و روان‌درمانی با رویکرد تحلیلی برای خیلی‌ها شبیه هم به نظر می‌رسند. فرقشان بیشتر در شکل گفت‌وگو و در چیزی است که از جلسه انتظار می‌رود.",
          ],
        },
        {
          title: "مشاورهٔ روان‌شناختی",
          paragraphs: [
            "مشاوره معمولاً برای روشن کردن یک موقعیت مشخص است: پرسیدن سؤال‌های عملی، یا پیدا کردن جهت در یک مقطع. گفت‌وگو روی همان وضعیت فعلی می‌ماند و کمک می‌کند تصویر اولیه‌ای شکل بگیرد.",
          ],
        },
        {
          title: "کار تحلیلی",
          paragraphs: [
            "روان‌درمانی با رویکرد تحلیلی فرصت بیشتری برای ماندن کنار تجربه می‌گذارد. اینجا می‌توان الگوها، رابطه، و معناهایی را دنبال کرد که در نگاه اول جمع نمی‌شوند. ممکن است فرد با یک سؤال مشخص بیاید، و کار کم‌کم لایه‌های بیشتری از تجربه را دربر بگیرد. نتیجه از پیش معلوم نیست.",
          ],
        },
        {
          title: "از کجا شروع کنید",
          paragraphs: [
            "لازم نیست پیش از تماس، نام دقیق مسیر را انتخاب کنید. خیلی از گفت‌وگوها با یک پیام کوتاه شروع می‌شوند و تناسب مسیر بعداً روشن‌تر می‌شود. اگر هنوز مردد هستید، صفحهٔ خدمات را بخوانید و چند خط در صفحهٔ تماس بنویسید. جلسات آنلاین و به زبان فارسی است؛ چه در ایران باشید چه خارج از ایران.",
          ],
        },
      ],
      cta: {
        template:
          "{{services}} را ببینید، یا از {{contact}} پیام بفرستید.",
        labels: {
          services: "خدمات",
          contact: "تماس",
        },
      },
    },
    en: {
      title: "Consultation and analytical work",
      description:
        "How psychological consultation and analytical psychotherapy differ, for a more realistic next step.",
      excerpt:
        "Consultation and analytical work can sound similar, but the shape of the conversation and what is expected of it are not the same.",
      sections: [
        {
          paragraphs: [
            "Psychological consultation and analytical psychotherapy sound alike to many people. The difference is mostly in the shape of the conversation and in what is expected from it.",
          ],
        },
        {
          title: "Psychological consultation",
          paragraphs: [
            "Consultation is usually for clarifying a specific situation: asking practical questions, or finding a direction at a particular moment. The conversation stays close to the present situation and helps an initial picture take shape.",
          ],
        },
        {
          title: "Analytical work",
          paragraphs: [
            "Psychotherapy with an analytical orientation leaves more room to stay with experience. There is time to follow patterns, relationship, and meanings that do not gather at first glance. Someone may arrive with a clear question, and the work can gradually take in more of the experience. An outcome is not known in advance.",
          ],
        },
        {
          title: "Where to begin",
          paragraphs: [
            "You do not need to choose the exact path before writing. Many conversations begin with a short message, and the fit becomes clearer later. If you are still unsure, read the Services page and write a few lines via Contact. Sessions are online and in Persian, whether you live in Iran or abroad.",
          ],
        },
      ],
      cta: {
        template: "See {{services}}, or go to {{contact}}.",
        labels: {
          services: "Services",
          contact: "Contact",
        },
      },
    },
  },
];

export const blogPostSlugs: BlogPostSlug[] = blogPosts.map((post) => post.slug);

export function isBlogPostSlug(value: string): value is BlogPostSlug {
  return blogPostSlugs.includes(value as BlogPostSlug);
}
