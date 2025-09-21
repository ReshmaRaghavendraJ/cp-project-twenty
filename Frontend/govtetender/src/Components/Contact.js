import Navbarss from "./Navbarss";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Contact() {
  return (
    <>
      <Navbarss />

      <div className="min-h-screen bg-gradient-to-r from-emerald-100 via-white to-emerald-200 
                      dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-16 px-6">
        <h1 className="text-4xl font-bold text-center text-pink-700 dark:text-emerald-400 mb-12">
          Contact Us
        </h1>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Phone */}
          <div className="flex items-center gap-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <Phone className="w-10 h-10 text-emerald-600" />
            <div>
              <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Phone</h2>
              <p className="text-gray-600 dark:text-gray-400">+91 98765 43210</p>
            </div>
          </div>

          {/* Email */}
          <div className="flex items-center gap-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <Mail className="w-10 h-10 text-yellow-600" />
            <div>
              <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Email</h2>
              <p className="text-gray-600 dark:text-gray-400">support@tenders.com</p>
            </div>
          </div>

          {/* Address */}
          <div className="flex items-center gap-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <MapPin className="w-10 h-10 text-violet-600" />
            <div>
              <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Office</h2>
              <p className="text-gray-600 dark:text-gray-400">MG Road, Bengaluru, Karnataka</p>
            </div>
          </div>

          {/* Working Hours */}
          <div className="flex items-center gap-4 p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
            <Clock className="w-10 h-10 text-pink-600" />
            <div>
              <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-200">Working Hours</h2>
              <p className="text-gray-600 dark:text-gray-400">Mon - Fri: 9:00 AM - 6:00 PM</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
