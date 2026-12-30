const examples = [
  {
    title: "Ad relevance",
    source: "Post · กระบอกน้ำสแตนเลส 750 มล.",
    evidence: "Product page · กระบอกน้ำสแตนเลส 500 มล.",
    decision: "Similar product",
    reason: "Both descriptions refer to a stainless steel water bottle. The listing offers 500 ml, but the post promises 750 ml. The capacity difference rules out an exact match."
  },
  {
    title: "AI response accuracy",
    source: "Store policy · เปลี่ยนสินค้าได้ภายใน 7 วันเมื่อแสดงใบเสร็จ",
    evidence: "AI answer · You can exchange items within 14 days.",
    decision: "Incorrect and incomplete",
    reason: "The answer doubles the exchange window and leaves out the receipt requirement. A correct reply would say, “You can exchange an item within seven days if you show your receipt.”"
  }
];

export default function ReviewExamples() {
  return <div className="mb-16">
    <p className="text-center mb-8 text-slate-700">Two fictional examples of review decisions. These examples use no client data.</p>
    <div className="grid md:grid-cols-2 gap-6">
      {examples.map(item => <article key={item.title} className="rounded-2xl bg-slate-900 text-slate-100 shadow-xl p-6 sm:p-8">
        <h3 className="text-2xl font-bold text-sky-200">{item.title}</h3>
        <div className="my-5 space-y-3 border-y border-white/15 py-5">
          <p>{item.source}</p><p>{item.evidence}</p>
        </div>
        <details className="group" open>
          <summary className="cursor-pointer font-semibold text-emerald-200">Decision · {item.decision}</summary>
          <p className="mt-3 leading-relaxed text-slate-200">{item.reason}</p>
        </details>
      </article>)}
    </div>
  </div>
}
