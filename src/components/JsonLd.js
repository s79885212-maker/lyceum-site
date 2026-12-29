// Sahifada koʻrinmaydi: qidiruv tizimlari va sunʼiy intellekt oʻqiydigan maʼlumot
export default function JsonLd({ data }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
