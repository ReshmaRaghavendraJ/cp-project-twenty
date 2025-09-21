import Navbarss from "./Navbarss";

export default function About() {
  const tenderImages = [
    { src: "https://www.constructionworld.in/assets/uploads/ed11d5ed2cf145c1c4852e3247f861eb.webp", title: "Construction Tender" },
    { src: "https://thumbs.dreamstime.com/b/farmer-planting-young-seedling-soil-sunset-farmer-planting-young-seedling-soil-sunset-close-up-hands-gently-holding-403357113.jpg", title: "Agriculture Tender" },
    { src: "https://newprojectinformation.com/wp-content/uploads/2023/06/41333-SUPER-pavers.jpg", title: "Road Tender" },
    { src: "https://i0.wp.com/www.railpost.in/wp-content/uploads/2024/09/Mahanadi-2.png?resize=880%2C660&ssl=1", title: "Bridge Tender" },
    { src: "https://5.imimg.com/data5/SELLER/Default/2025/4/505861892/WG/BR/OP/69952167/constru-o-civil-uma-vis-o-abrangente-da-ind-stria-jpeg-500x500.jpeg", title: "Building Tender" },
    { src: "https://railanalysis.in/wp-content/uploads/2024/09/IRCON-awards-tender-to-Ms-Triveni-Engicons-Pvt.-Ltd.-Chhattisgarh-East-West-Rail-Corridor0A-1.png", title: "Infrastructure Tender" },
  ];

  return (
    <>
      <Navbarss />

      <div className="min-h-screen bg-gradient-to-r from-emerald-100 via-white to-emerald-200 
                      dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-12 px-6">
        <h1 className="text-4xl font-bold text-center text-pink-700 dark:text-emerald-400 mb-8">
          Tender Image Gallery
        </h1>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tenderImages.map((img, index) => (
            <div
              key={index}
              className="relative group overflow-hidden rounded-xl shadow-lg hover:shadow-2xl transition"
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
              />
              <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 
                              group-hover:opacity-100 transition">
                <span className="text-white text-lg font-semibold">{img.title}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
