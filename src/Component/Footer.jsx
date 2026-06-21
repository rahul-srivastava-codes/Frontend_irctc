export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6 mt-10">
      <div className="container mx-auto px-6">
        
        {/* Footer Top */}
        <div className="grid md:grid-cols-3 gap-6">
          
          {/* About */}
          <div>
            <h3 className="text-lg font-semibold mb-2">
              Railway Reservation System
            </h3>
            <p className="text-sm text-gray-300">
              Book train tickets, check schedules, view seat availability,
              and manage your journeys with ease.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
            <ul className="space-y-1 text-sm text-gray-300">
              <li><a href="/">Home</a></li>
              <li><a href="/trains">Search Trains</a></li>
              <li><a href="/booking">Book Ticket</a></li>
              <li><a href="/pnr">PNR Status</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Contact Us</h3>
            <p className="text-sm text-gray-300">
              📞 Helpline: 139
            </p>
            <p className="text-sm text-gray-300">
              📧 support@railwayreservation.com
            </p>
            <p className="text-sm text-gray-300">
              Available 24×7
            </p>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-700 mt-6 pt-4 text-center text-sm text-gray-400">
          © {new Date().getFullYear()} Railway Reservation System. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}