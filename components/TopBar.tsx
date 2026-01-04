export default function TopBar() {
  return (
    <div className="bg-black text-white text-sm py-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center lg:justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a href="tel:+19513269602" className="hover:text-red-500 transition-colors">
              (951) 326-9602
            </a>
            <a href="tel:+19513315821" className="hover:text-red-500 transition-colors">
              (951) 331-5821
            </a>
            <a href="mailto:info@hibachisocal.com" className="hover:text-red-500 transition-colors">
              info@hibachisocal.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

