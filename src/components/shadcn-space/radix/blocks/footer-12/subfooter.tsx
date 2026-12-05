export default function Subfooter() {
  return (
    <div className="flex flex-col gap-2 border-t border-gold/20 pt-6 text-xs tracking-[0.08em] text-cream/50 sm:flex-row sm:items-center sm:justify-between">
      <p>© {new Date().getFullYear()} PLEZNT Fragrances LLP. All rights reserved.</p>
      <p>FDA &amp; MPCB compliant · MSME, Udyam &amp; GST registered</p>
    </div>
  );
}
