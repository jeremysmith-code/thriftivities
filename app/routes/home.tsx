import { Link } from "react-router";
import { useLoaderData } from "react-router";

export async function loader() {
  const API_URL =
    (import.meta as ImportMeta & { env?: { VITE_API_URL?: string } }).env
      ?.VITE_API_URL ?? "http://localhost:5000";
  const products = await fetch(`${API_URL}/api/products`).then((response) =>
    response.json(),
  );
  console.log(products);
  return products;
}

export default function Home({ loaderData }: any) {
  const products = useLoaderData() as any[];
  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;
  return (
    <main className="bg-linear-to-r from-[#777049] via-[#241f10] to-black">
      <div className="flex flex-col mx-50 ">
        <nav className="grid grid-cols-3 p-2 bg-[#F4F0EA]  rounded-lg mt-5">
          <h1 className="font-bold text-2xl">Thriftivities</h1>
          <div>
            <Link
              className="p-6 hover:underline underline-offset-1 active:scale-[.97]"
              to={`/clothing`}
            >
              clothing
            </Link>
            <Link
              className="p-6 hover:underline underline-offset-1 active:scale-[.97]"
              to={`/electronics`}
            >
              electronics
            </Link>
            <Link
              className="p-6 hover:underline underline-offset-1 active:scale-[.97]"
              to={`/jewelery`}
            >
              jewelery
            </Link>
          </div>
          <Link className="pl-5" to={token ? "/profile" : "/login"}>
            My Profile
          </Link>
        </nav>

        <div className=" rounded-lg mt-7  ">
          <img
            className="w-full h-auto rounded-xl object-contain"
            src="header.png"
            alt="Thriftivities"
          ></img>
        </div>
        <div className="grid grid-cols-4 gap-7 my-10">
          {products.map((product) => (
            <Link to={`/products/${product._id}`}>
              <div
                key={product.id}
                className="bg-[#F4F0EA]  p-3 flex h-105 flex-col overflow-hidden rounded-2xl  shadow "
              >
                <img
                  className="h-52 w-full object-contain  "
                  src={product.image}
                  alt={product.title}
                />
                <h2 className="text-2xl pt-5">{product.title}</h2>
              </div>
            </Link>
          ))}
        </div>
      </div>
      <footer className="bg-black text-white p-30">
        <div className="flex justify-between text-2xl">
          <div className="p-3 text-[#ceaf8a]">
            <h1 className="underline underline-offset-1">Contact Us</h1>
            <p>reach us via ;</p>
            <p>Tel.no:</p>
            <span>+254789435612</span>
            <p>Our email address:</p>
            <span>thriftivities@co.ke</span>
          </div>
          <div className="p-3 text-[#ceaf8a]">
            <h1 className="underline underline-offset-1">Our Location</h1>
            <p>We have our physical offices at:</p>
            <p>Accra Plaza,Moi Avenue,Nairobi</p>
            <p>Western Complex,Raila Odinga Way,Paklands</p>
          </div>
        </div>
        <div className="flex  flex-1 justify-center gap-20 mt-5 ">
          <a href="https://instagram.com">Instagram</a>
          <a href="https://tiktok.com">TikTok</a>
          <a href="http://facebook.com">Facebook</a>
        </div>
      </footer>
    </main>
  );
}
