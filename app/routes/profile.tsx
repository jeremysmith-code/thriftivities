import { Link } from "react-router";
import { useEffect, useState } from "react";

type Product = {
  _id: string;
  title: string;
  price: number;
  image: string;
};

type CartItem = {
  _id: string;
  quantity: number;
  product: Product;
};

export default function Profile() {
  const [user, setUser] = useState<{ name: string; email: string } | null>(
    () => {
      const storedUser = localStorage.getItem("user");
      return storedUser ? JSON.parse(storedUser) : null;
    },
  );
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Don't run this code during server-side rendering
    if (typeof window === "undefined") return;

    const storedUser = localStorage.getItem("user");

    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }

    async function fetchCart() {
      try {
        const token = localStorage.getItem("token");

        if (!token) {
          setLoading(false);
          return;
        }

        const API_URL = (
          import.meta as ImportMeta & { env?: { VITE_API_URL?: string } }
        ).env?.VITE_API_URL ?? "http://localhost:5000";

        const response = await fetch(`${API_URL}/api/cart`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await response.json();
        setCart(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchCart();
  }, []);
  const total = cart.reduce((sum, item) => {
    return sum + item.product.price * item.quantity;
  }, 0);

  if (loading) {
    return <h1>Loading cart...</h1>;
  }

  if (!user) {
    return <h1>User not found.</h1>;
  }

  const removeItem = async (cartId: string) => {
    try {
      const token = localStorage.getItem("token");

      const response = await fetch(`http://localhost:5000/api/cart/${cartId}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (response.ok) {
        // Remove the item from the UI
        setCart((prevCart) => prevCart.filter((item) => item._id !== cartId));
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <>
      <main className=" bg-linear-to-r from-[#777049] via-[#241f10] to-black  ">
        <Link to={`/`} className="text-3xl font-bold mb-6 p-5">
          Thriftivities
        </Link>
        <div className="p-10 mb-50">
          <h1 className="text-4xl font-bold">Welcome, {user.name}</h1>

          <p className="mb-10">{user.email}</p>
          <div className="bg-[#F4F0EA] p-5 rounded-2xl">
            <h2 className="text-3xl font-bold mb-6">My Cart</h2>

            {cart.length === 0 ? (
              <p>Your cart is empty.</p>
            ) : (
              cart.map((item) => (
                <div
                  key={item._id}
                  className="border rounded-lg p-4 mb-4 flex gap-4"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.title}
                    className="w-28 h-28 object-contain"
                  />

                  <div>
                    <h3 className="font-bold text-xl">{item.product.title}</h3>

                    <p>KSh {item.product.price}</p>

                    <p>Quantity: {item.quantity}</p>
                  </div>
                  <button
                    onClick={() => removeItem(item._id)}
                    className="mt-3 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded"
                  >
                    Remove
                  </button>
                </div>
              ))
            )}
            <h2 className="mt-8 text-2xl font-bold">
              Total: KSh {total.toFixed(2)}
            </h2>
          </div>
        </div>
        <footer className="bg-black text-white p-30 ">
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
    </>
  );
}
