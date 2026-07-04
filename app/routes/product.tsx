import { useLoaderData } from "react-router";
import { useNavigate } from "react-router";
import { useLocation } from "react-router";
import { Link } from "react-router";
export async function loader({ params }: any) {
  const API_URL =
    (import.meta as ImportMeta & { env?: { VITE_API_URL?: string } }).env
      ?.VITE_API_URL ?? "http://localhost:5000";
  const products = await fetch(`${API_URL}/api/products/${params.id}`).then(
    (response) => response.json(),
  );
  console.log(products);
  return products;
}

export default function Product() {
  const product = useLoaderData() as any;
  const navigate = useNavigate();
  const location = useLocation();

  const handleBuy = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      navigate("/login", {
        state: {
          from: location.pathname,
        },
      });

      return;
    }
    const API_URL =
      (import.meta as ImportMeta & { env?: { VITE_API_URL?: string } }).env
        ?.VITE_API_URL ?? "http://localhost:5000";

    try {
      const response = await fetch(`${API_URL}/api/cart`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          productId: product._id,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        alert("Product added to cart!");
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    }
    console.log(product);
  };
  return (
    <main className="bg-linear-to-r from-[#777049] via-[#241f10] to-black ">
      <div className="flex flex-col mx-50 ">
        <nav className="grid grid-cols-3 p-2 bg-[#F4F0EA]  rounded-lg mt-5">
          <Link to={`/`} className="font-bold text-2xl">
            Thriftivities
          </Link>
          <div>
            <Link className="p-6" to={`/clothing`}>
              clothing
            </Link>
            <Link className="p-6" to={`/electronics`}>
              electronics
            </Link>
            <Link className="p-6" to={`/jewelery`}>
              jewelery
            </Link>
          </div>
          <Link className="pl-5" to={`/login`}>
            My Profile
          </Link>
        </nav>

        <div className="bg-[#F4F0EA] mt-5 grid rounded-2xl mb-10 p-8 grid-cols-2 mx-50">
          <img src={product.image} alt={product.title} />
          <div>
            <h2 className="text-4xl font-sans font-bold mb-5 ">
              {product.title}
            </h2>
            <p className=" mb-30 font-serif">{product.description}</p>
            <span className=" block text-3xl font-extrabold mb-15">
              $ {product.price}
            </span>
            <button
              onClick={handleBuy}
              className="  bg-amber-200 px-5 py-2 text-2xl font-semibold rounded-lg active:scale-[.97] transition ease-in-out duration-500 hover:ring-2 hover:ring-gray-700"
            >
              Buy
            </button>
          </div>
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
