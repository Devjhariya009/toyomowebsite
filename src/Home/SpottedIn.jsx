export default function SpottedIn() {
  return (
     <div className="bg-[#fdf2e9]py-16 px-4 md:px-20 py-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Our Mission */}
        <div>
          <h2 className="text-3xl font-bold text-center mb-2 text-[#737300]">Our Mission</h2>
          <div className="w-16 h-1 bg-yellow-500 mx-auto mb-6" />
          <ul className="space-y-3 text-gray-800 list-disc list-inside">
            <li>We Bring Exclusive Deals for you</li>
            <li>Budget Friendly Online Marketplace</li>
            <li>Many Exclusive Services to choose from Us</li>
            <li>Client’s Satisfaction is Considered As Topmost Priority.</li>
          </ul>
        </div>

        {/* Our Vision */}
        <div className="text-right">
          <h2 className="text-3xl font-bold text-center mb-2 text-[#737300]">Our Vision</h2>
          <div className="w-16 h-1 bg-yellow-500 mx-auto mb-6" />
          <ul className="space-y-3 text-gray-800 list-none rtl">
            <li>
              .A Great Value-Added Company Providing Best Online Market Place Services
            </li>
            <li>
              Best Quality Product With Out Any Customer Complaint. Fast Shipping Service
            </li>
            <li>
              .Customer Satisfaction With First Priority
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
